var sx = Object.defineProperty;
var ix = (e, t, n) => t in e ? sx(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ci = (e, t, n) => ix(e, typeof t != "symbol" ? t + "" : t, n);
var Cr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Aw(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Ew(e) {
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
      typeof Cr < "u" && Cr || {}, r = {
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
      function u(b) {
        return typeof b != "string" && (b = String(b)), b;
      }
      function d(b) {
        var E = {
          next: function() {
            var Y = b.shift();
            return { done: Y === void 0, value: Y };
          }
        };
        return r.iterable && (E[Symbol.iterator] = function() {
          return E;
        }), E;
      }
      function f(b) {
        this.map = {}, b instanceof f ? b.forEach(function(E, Y) {
          this.append(Y, E);
        }, this) : Array.isArray(b) ? b.forEach(function(E) {
          if (E.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + E.length);
          this.append(E[0], E[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(E) {
          this.append(E, b[E]);
        }, this);
      }
      f.prototype.append = function(b, E) {
        b = a(b), E = u(E);
        var Y = this.map[b];
        this.map[b] = Y ? Y + ", " + E : E;
      }, f.prototype.delete = function(b) {
        delete this.map[a(b)];
      }, f.prototype.get = function(b) {
        return b = a(b), this.has(b) ? this.map[b] : null;
      }, f.prototype.has = function(b) {
        return this.map.hasOwnProperty(a(b));
      }, f.prototype.set = function(b, E) {
        this.map[a(b)] = u(E);
      }, f.prototype.forEach = function(b, E) {
        for (var Y in this.map)
          this.map.hasOwnProperty(Y) && b.call(E, this.map[Y], Y, this);
      }, f.prototype.keys = function() {
        var b = [];
        return this.forEach(function(E, Y) {
          b.push(Y);
        }), d(b);
      }, f.prototype.values = function() {
        var b = [];
        return this.forEach(function(E) {
          b.push(E);
        }), d(b);
      }, f.prototype.entries = function() {
        var b = [];
        return this.forEach(function(E, Y) {
          b.push([Y, E]);
        }), d(b);
      }, r.iterable && (f.prototype[Symbol.iterator] = f.prototype.entries);
      function l(b) {
        if (!b._noBody) {
          if (b.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          b.bodyUsed = !0;
        }
      }
      function g(b) {
        return new Promise(function(E, Y) {
          b.onload = function() {
            E(b.result);
          }, b.onerror = function() {
            Y(b.error);
          };
        });
      }
      function w(b) {
        var E = new FileReader(), Y = g(E);
        return E.readAsArrayBuffer(b), Y;
      }
      function v(b) {
        var E = new FileReader(), Y = g(E), R = /charset=([A-Za-z0-9_-]+)/.exec(b.type), ne = R ? R[1] : "utf-8";
        return E.readAsText(b, ne), Y;
      }
      function x(b) {
        for (var E = new Uint8Array(b), Y = new Array(E.length), R = 0; R < E.length; R++)
          Y[R] = String.fromCharCode(E[R]);
        return Y.join("");
      }
      function I(b) {
        if (b.slice)
          return b.slice(0);
        var E = new Uint8Array(b.byteLength);
        return E.set(new Uint8Array(b)), E.buffer;
      }
      function j() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && s(b) ? (this._bodyArrayBuffer = I(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = I(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var b = l(this);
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
            var b = l(this);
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
          var b = l(this);
          if (b)
            return b;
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
      function L(b) {
        var E = b.toUpperCase();
        return H.indexOf(E) > -1 ? E : b;
      }
      function D(b, E) {
        if (!(this instanceof D))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        E = E || {};
        var Y = E.body;
        if (b instanceof D) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, E.headers || (this.headers = new f(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !Y && b._bodyInit != null && (Y = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = E.credentials || this.credentials || "same-origin", (E.headers || !this.headers) && (this.headers = new f(E.headers)), this.method = L(E.method || this.method || "GET"), this.mode = E.mode || this.mode || null, this.signal = E.signal || this.signal || function() {
          if ("AbortController" in n) {
            var re = new AbortController();
            return re.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && Y)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(Y), (this.method === "GET" || this.method === "HEAD") && (E.cache === "no-store" || E.cache === "no-cache")) {
          var R = /([?&])_=[^&]*/;
          if (R.test(this.url))
            this.url = this.url.replace(R, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ne = /\?/;
            this.url += (ne.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      D.prototype.clone = function() {
        return new D(this, { body: this._bodyInit });
      };
      function O(b) {
        var E = new FormData();
        return b.trim().split("&").forEach(function(Y) {
          if (Y) {
            var R = Y.split("="), ne = R.shift().replace(/\+/g, " "), re = R.join("=").replace(/\+/g, " ");
            E.append(decodeURIComponent(ne), decodeURIComponent(re));
          }
        }), E;
      }
      function U(b) {
        var E = new f(), Y = b.replace(/\r?\n[\t ]+/g, " ");
        return Y.split("\r").map(function(R) {
          return R.indexOf(`
`) === 0 ? R.substr(1, R.length) : R;
        }).forEach(function(R) {
          var ne = R.split(":"), re = ne.shift().trim();
          if (re) {
            var Se = ne.join(":").trim();
            try {
              E.append(re, Se);
            } catch (Ce) {
              console.warn("Response " + Ce.message);
            }
          }
        }), E;
      }
      j.call(D.prototype);
      function se(b, E) {
        if (!(this instanceof se))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (E || (E = {}), this.type = "default", this.status = E.status === void 0 ? 200 : E.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = E.statusText === void 0 ? "" : "" + E.statusText, this.headers = new f(E.headers), this.url = E.url || "", this._initBody(b);
      }
      j.call(se.prototype), se.prototype.clone = function() {
        return new se(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, se.error = function() {
        var b = new se(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var Q = [301, 302, 303, 307, 308];
      se.redirect = function(b, E) {
        if (Q.indexOf(E) === -1)
          throw new RangeError("Invalid status code");
        return new se(null, { status: E, headers: { location: b } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(E, Y) {
          this.message = E, this.name = Y;
          var R = Error(E);
          this.stack = R.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function W(b, E) {
        return new Promise(function(Y, R) {
          var ne = new D(b, E);
          if (ne.signal && ne.signal.aborted)
            return R(new t.DOMException("Aborted", "AbortError"));
          var re = new XMLHttpRequest();
          function Se() {
            re.abort();
          }
          re.onload = function() {
            var N = {
              statusText: re.statusText,
              headers: U(re.getAllResponseHeaders() || "")
            };
            ne.url.indexOf("file://") === 0 && (re.status < 200 || re.status > 599) ? N.status = 200 : N.status = re.status, N.url = "responseURL" in re ? re.responseURL : N.headers.get("X-Request-URL");
            var M = "response" in re ? re.response : re.responseText;
            setTimeout(function() {
              Y(new se(M, N));
            }, 0);
          }, re.onerror = function() {
            setTimeout(function() {
              R(new TypeError("Network request failed"));
            }, 0);
          }, re.ontimeout = function() {
            setTimeout(function() {
              R(new TypeError("Network request timed out"));
            }, 0);
          }, re.onabort = function() {
            setTimeout(function() {
              R(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Ce(N) {
            try {
              return N === "" && n.location.href ? n.location.href : N;
            } catch {
              return N;
            }
          }
          if (re.open(ne.method, Ce(ne.url), !0), ne.credentials === "include" ? re.withCredentials = !0 : ne.credentials === "omit" && (re.withCredentials = !1), "responseType" in re && (r.blob ? re.responseType = "blob" : r.arrayBuffer && (re.responseType = "arraybuffer")), E && typeof E.headers == "object" && !(E.headers instanceof f || n.Headers && E.headers instanceof n.Headers)) {
            var rt = [];
            Object.getOwnPropertyNames(E.headers).forEach(function(N) {
              rt.push(a(N)), re.setRequestHeader(N, u(E.headers[N]));
            }), ne.headers.forEach(function(N, M) {
              rt.indexOf(M) === -1 && re.setRequestHeader(M, N);
            });
          } else
            ne.headers.forEach(function(N, M) {
              re.setRequestHeader(M, N);
            });
          ne.signal && (ne.signal.addEventListener("abort", Se), re.onreadystatechange = function() {
            re.readyState === 4 && ne.signal.removeEventListener("abort", Se);
          }), re.send(typeof ne._bodyInit > "u" ? null : ne._bodyInit);
        });
      }
      return W.polyfill = !0, n.fetch || (n.fetch = W, n.Headers = f, n.Request = D, n.Response = se), t.Headers = f, t.Request = D, t.Response = se, t.fetch = W, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : Cr);
})();
const ax = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function cx(e, t) {
  const n = {};
  return Object.assign(n, ax, t), await fetch(e, n);
}
function lx(e) {
  let t = cx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function ux(...e) {
  const { fetchLib: t, middlewares: n } = lx(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var Va;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Va || (Va = {}));
var Xi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Xi || (Xi = {}));
var og;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(og || (og = {}));
const dx = "https://api.mainnet.hiro.so", fx = "https://api.testnet.hiro.so", hx = "http://localhost:3999", px = ["mainnet", "testnet", "devnet", "mocknet"];
let Xa = class {
  constructor(t) {
    this.version = Xi.Mainnet, this.chainId = Va.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Xi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? ux();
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
Xa.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new iu();
    case "testnet":
      return new gx();
    case "devnet":
      return new yx();
    case "mocknet":
      return new $w();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${px.join(", ")}`);
  }
};
Xa.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Xa.fromName(e);
let iu = class extends Xa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? dx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Xi.Mainnet, this.chainId = Va.Mainnet;
  }
}, gx = class extends Xa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? fx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Xi.Testnet, this.chainId = Va.Testnet;
  }
}, $w = class extends Xa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? hx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Xi.Testnet, this.chainId = Va.Testnet;
  }
};
const yx = $w, Iw = "xtrata.wallet.bridge.v1", mx = (e) => typeof e == "object" && e !== null && e.protocol === Iw, wx = (e) => mx(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", bx = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class vc extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const sg = 12e4;
class Sx {
  constructor(t) {
    Ci(this, "pending", /* @__PURE__ */ new Map());
    Ci(this, "listenTarget");
    Ci(this, "closed", !1);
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
    Ci(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !wx(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new vc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new vc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new vc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = bx(), o = { protocol: Iw, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const u = setTimeout(() => {
        this.pending.delete(s), a(
          new vc(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? sg}ms.`
          )
        );
      }, this.options.timeoutMs ?? sg);
      this.pending.set(s, { resolve: i, reject: a, timer: u }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new vc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const xx = ["SP", "SM"], vx = ["ST", "SN"], kx = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return xx.includes(n) ? "mainnet" : vx.includes(n) ? "testnet" : null;
}, Ax = () => {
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
}, Ex = () => typeof window > "u" || !window.localStorage ? Ax() : window.localStorage, Od = "xtrata.v15.1.wallet.session", ig = "mainnet", wu = { isConnected: !1 }, $x = (e) => e.address ? kx(e.address) ?? e.network : e.network, Lw = (e) => !e.isConnected || !e.address ? { ...wu } : $x(e) !== ig ? { ...wu } : {
  isConnected: !0,
  address: e.address,
  network: ig,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, Ix = (e) => {
  if (!e)
    return { ...wu };
  try {
    const t = JSON.parse(e);
    return Lw(t);
  } catch {
    return { ...wu };
  }
}, Lx = (e) => {
  const t = Lw(e);
  return JSON.stringify(t);
}, Cx = (e) => {
  const t = Ex();
  return {
    load: () => Ix(t.getItem(Od)),
    save: (n) => {
      t.setItem(Od, Lx(n));
    },
    clear: () => {
      t.removeItem(Od);
    }
  };
}, Tx = "https://browser.blockstack.org/auth", Nx = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Cw = ["store_write"], Bx = "blockstack-session", _x = {
  logLevel: "debug"
}, sa = {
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
Object.freeze(sa);
class lc extends Error {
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
class Mx extends lc {
  constructor(t, n = "") {
    super({ code: sa.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class ag extends lc {
  constructor(t = "") {
    super({ code: sa.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class gl extends lc {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: sa.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class cg extends lc {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: sa.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class Uf extends lc {
  constructor(t) {
    super({ code: sa.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Tw extends lc {
  constructor(t) {
    super({ code: sa.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const lg = ["debug", "info", "warn", "error", "none"], Df = {};
for (let e = 0; e < lg.length; e++) {
  const t = lg[e];
  Df[t] = e;
}
class Ha {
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
    return Df[_x.logLevel] <= Df[t];
  }
}
function Px() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function Hx() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Ud(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function Ox() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function Ux() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function Dx(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Yh(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = Ux(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    Ha.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = Dx(s, e.toString(), n);
    throw Ha.error(o), new Error(o);
  }
  if (r)
    return {};
}
function gi(e, t) {
  return Wh(Sr(e), t);
}
function Sr(e) {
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
  if (Ur(e, Uint8Array))
    return BigInt(`0x${ut(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function Fx(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function ug(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function el(e, t = 8) {
  return (typeof e == "bigint" ? e : Sr(e)).toString(16).padStart(t * 2, "0");
}
function Yu(e) {
  return parseInt(e, 16);
}
function Wh(e, t = 16) {
  const n = el(e, t);
  return nn(n);
}
function jx(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function Rx(e, t) {
  return e & BigInt(1) << t;
}
function Ff(e) {
  return zx(BigInt(`0x${ut(e)}`), BigInt(e.byteLength * 8));
}
function zx(e, t) {
  return Rx(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const Vx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ut(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Vx[n];
  return t;
}
function nn(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = Fx(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function ia(e) {
  return new TextEncoder().encode(e);
}
function tl(e) {
  return new TextDecoder().decode(e);
}
function Xx(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function Gx(e) {
  return String.fromCharCode.apply(null, e);
}
function qx(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function dg(e) {
  if (e.some(qx))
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
  return Ko(...e.map((t) => typeof t == "number" ? dg([t]) : t instanceof Array ? dg(t) : t));
}
function Ur(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Nw = "https://api.mainnet.hiro.so", Bw = "https://api.testnet.hiro.so", _w = "http://localhost:3999", Kx = "https://hub.blockstack.org", Yx = 33, Dd = 32;
function Wx(e) {
  if (e.length < Dd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Dd * 2), r = e.slice(2 + Dd * 2);
  return {
    recoveryId: Yu(t),
    r: n,
    s: r
  };
}
function Jh(e) {
  const t = typeof e == "string" ? nn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function Jx(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function Zx(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function Qx(e, t) {
  return e[t];
}
function ev(e, t, n = 0) {
  return e[n] = t, e;
}
function tv(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Gi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const nv = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function rv(e, t) {
  const n = {};
  return Object.assign(n, nv, t), await fetch(e, n);
}
function ov(e) {
  let t = rv, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function sv(...e) {
  const { fetchLib: t, middlewares: n } = ov(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class Mw {
  constructor(t = Cw.slice(), n = ((a) => (a = Yh("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = Tx) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function jf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function iv(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Pw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function av(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  jf(e.outputLen), jf(e.blockLen);
}
function cv(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function lv(e, t) {
  Pw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Pi = {
  number: jf,
  bool: iv,
  bytes: Pw,
  hash: av,
  exists: cv,
  output: lv
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Fd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Po = (e, t) => e << 32 - t | e >>> t, uv = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!uv)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function dv(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Zh(e) {
  if (typeof e == "string" && (e = dv(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Hw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function aa(e) {
  const t = (r) => e().update(Zh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Ow = class extends Hw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Pi.hash(t);
    const r = Zh(n);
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
    return Pi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Pi.exists(this), Pi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const Wu = (e, t, n) => new Ow(e, t).update(n).digest();
Wu.create = (e, t) => new Ow(e, t);
function fv(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let Qh = class extends Hw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Fd(this.buffer);
  }
  update(t) {
    Pi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Zh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Fd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Pi.exists(this), Pi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    fv(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Fd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const hv = (e, t, n) => e & t ^ ~e & n, pv = (e, t, n) => e & t ^ e & n ^ t & n, gv = new Uint32Array([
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
let Uw = class extends Qh {
  constructor() {
    super(64, 32, 8, !1), this.A = Ts[0] | 0, this.B = Ts[1] | 0, this.C = Ts[2] | 0, this.D = Ts[3] | 0, this.E = Ts[4] | 0, this.F = Ts[5] | 0, this.G = Ts[6] | 0, this.H = Ts[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ns[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ns[l - 15], w = Ns[l - 2], v = Po(g, 7) ^ Po(g, 18) ^ g >>> 3, x = Po(w, 17) ^ Po(w, 19) ^ w >>> 10;
      Ns[l] = x + Ns[l - 7] + v + Ns[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Po(a, 6) ^ Po(a, 11) ^ Po(a, 25), w = f + g + hv(a, u, d) + gv[l] + Ns[l] | 0, x = (Po(r, 2) ^ Po(r, 13) ^ Po(r, 22)) + pv(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ns.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, yv = class extends Uw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ga = aa(() => new Uw());
aa(() => new yv());
const mv = {}, Dw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mv
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const en = BigInt(0), An = BigInt(1), si = BigInt(2), _c = BigInt(3), fg = BigInt(8), fn = Object.freeze({
  a: en,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: An,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), hg = (e, t) => (e + t / si) / t, yl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = fn, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -An * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = hg(o * e, t), u = hg(-r * e, t);
    let d = Ge(e - a * n - u * s, t), f = Ge(-a * r - u * o, t);
    const l = d > i, g = f > i;
    if (l && (d = t - d), g && (f = t - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: l, k1: d, k2neg: g, k2: f };
  }
}, $o = 32, qi = 32, Fw = 32, bu = $o + 1, Su = 2 * $o + 1;
function pg(e) {
  const { a: t, b: n } = fn, r = Ge(e * e), s = Ge(r * e);
  return Ge(s + t * e + n);
}
const ml = fn.a === en;
class ep extends Error {
  constructor(t) {
    super(t);
  }
}
function gg(e) {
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
    const n = vv(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return sn.toAffineBatch(t).map(sn.fromAffine);
  }
  equals(t) {
    gg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, u = Ge(s * s), d = Ge(a * a), f = Ge(n * d), l = Ge(o * u), g = Ge(Ge(r * a) * d), w = Ge(Ge(i * s) * u);
    return f === l && g === w;
  }
  negate() {
    return new sn(this.x, Ge(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = Ge(t * t), o = Ge(n * n), i = Ge(o * o), a = t + o, u = Ge(si * (Ge(a * a) - s - i)), d = Ge(_c * s), f = Ge(d * d), l = Ge(f - si * u), g = Ge(d * (u - l) - fg * i), w = Ge(si * n * r);
    return new sn(l, g, w);
  }
  add(t) {
    gg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === en || i === en)
      return this;
    if (n === en || r === en)
      return t;
    const u = Ge(s * s), d = Ge(a * a), f = Ge(n * d), l = Ge(o * u), g = Ge(Ge(r * a) * d), w = Ge(Ge(i * s) * u), v = Ge(l - f), x = Ge(w - g);
    if (v === en)
      return x === en ? this.double() : sn.ZERO;
    const I = Ge(v * v), j = Ge(v * I), H = Ge(f * I), L = Ge(x * x - j - si * H), D = Ge(x * (H - L) - g * j), O = Ge(s * a * v);
    return new sn(L, D, O);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = sn.ZERO;
    if (typeof t == "bigint" && t === en)
      return n;
    let r = wg(t);
    if (r === An)
      return this;
    if (!ml) {
      let l = n, g = this;
      for (; r > en; )
        r & An && (l = l.add(g)), g = g.double(), r >>= An;
      return l;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = yl.splitScalar(r), u = n, d = n, f = this;
    for (; o > en || a > en; )
      o & An && (u = u.add(f)), a & An && (d = d.add(f)), f = f.double(), o >>= An, a >>= An;
    return s && (u = u.negate()), i && (d = d.negate()), d = new sn(Ge(d.x * yl.beta), d.y, d.z), u.add(d);
  }
  precomputeWindow(t) {
    const n = ml ? 128 / t + 1 : 256 / t + 1, r = [];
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
    !n && this.equals(sn.BASE) && (n = Vt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Rf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = sn.normalizeZ(s), Rf.set(n, s)));
    let o = sn.ZERO, i = sn.BASE;
    const a = 1 + (ml ? 128 / r : 256 / r), u = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, l = BigInt(r);
    for (let g = 0; g < a; g++) {
      const w = g * u;
      let v = Number(t & d);
      t >>= l, v > u && (v -= f, t += An);
      const x = w, I = w + Math.abs(v) - 1, j = g % 2 !== 0, H = v < 0;
      v === 0 ? i = i.add(wl(j, s[x])) : o = o.add(wl(H, s[I]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = wg(t), s, o;
    if (ml) {
      const { k1neg: i, k1: a, k2neg: u, k2: d } = yl.splitScalar(r);
      let { p: f, f: l } = this.wNAF(a, n), { p: g, f: w } = this.wNAF(d, n);
      f = wl(i, f), g = wl(u, g), g = new sn(Ge(g.x * yl.beta), g.y, g.z), s = f.add(g), o = l.add(w);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return sn.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(sn.ZERO);
    t == null && (t = o ? fg : uc(s));
    const i = t, a = Ge(i * i), u = Ge(a * i), d = Ge(n * a), f = Ge(r * u), l = Ge(s * i);
    if (o)
      return Vt.ZERO;
    if (l !== An)
      throw new Error("invZ was invalid");
    return new Vt(d, f);
  }
}
sn.BASE = new sn(fn.Gx, fn.Gy, An);
sn.ZERO = new sn(en, An, en);
function wl(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Rf = /* @__PURE__ */ new WeakMap();
class Vt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Rf.delete(this);
  }
  hasEvenY() {
    return this.y % si === en;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Zr(n ? t : t.subarray(1));
    if (!au(r))
      throw new Error("Point is not on curve");
    const s = pg(r);
    let o = xv(s);
    const i = (o & An) === An;
    n ? i && (o = Ge(-o)) : (t[0] & 1) === 1 !== i && (o = Ge(-o));
    const a = new Vt(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Zr(t.subarray(1, $o + 1)), r = Zr(t.subarray($o + 1, $o * 2 + 1)), s = new Vt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Yo(t), r = n.length, s = n[0];
    if (r === $o)
      return this.fromCompressedHex(n);
    if (r === bu && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Su && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${bu} compressed bytes or ${Su} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return Vt.BASE.multiply(Ki(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = zw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = tp(Yo(t)), { n: a } = fn, u = r === 2 || r === 3 ? s + a : s, d = uc(u, a), f = Ge(-i * d, a), l = Ge(o * d, a), g = r & 1 ? "03" : "02", w = Vt.fromHex(g + li(u)), v = Vt.BASE.multiplyAndAddUnsafe(w, f, l);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(t = !1) {
    return ui(this.toHex(t));
  }
  toHex(t = !1) {
    const n = li(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${li(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!au(n) || !au(r))
      throw new Error(t);
    const s = Ge(r * r), o = pg(n);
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
    const s = sn.fromAffine(this), o = n === en || n === An || this !== Vt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = sn.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(sn.ZERO) ? void 0 : a.toAffine();
  }
}
Vt.BASE = new Vt(fn.Gx, fn.Gy);
Vt.ZERO = new Vt(en, en);
function yg(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function mg(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${qa(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Zr(n), left: e.subarray(t + 2) };
}
function wv(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${qa(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = mg(e.subarray(2)), { data: r, left: s } = mg(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${qa(s)}`);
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
    const s = n ? qa(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Jr(xu(s.slice(0, 64)), xu(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = wv(n ? t : ui(t));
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
    return ui(this.toDERHex());
  }
  toDERHex() {
    const t = yg(kc(this.s)), n = yg(kc(this.r)), r = t.length / 2, s = n.length / 2, o = kc(r), i = kc(s);
    return `30${kc(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return ui(this.toCompactHex());
  }
  toCompactHex() {
    return li(this.r) + li(this.s);
  }
}
function ri(...e) {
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
const bv = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function qa(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += bv[e[n]];
  return t;
}
const Sv = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function li(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(en <= e && e < Sv))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function Ka(e) {
  const t = ui(li(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function kc(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function xu(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function ui(e) {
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
  return xu(qa(e));
}
function Yo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : ui(e);
}
function wg(e) {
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
function xv(e) {
  const { P: t } = fn, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), u = e * e * e % t, d = u * u * e % t, f = ro(d, _c) * d % t, l = ro(f, _c) * d % t, g = ro(l, si) * u % t, w = ro(g, r) * g % t, v = ro(w, s) * w % t, x = ro(v, i) * v % t, I = ro(x, a) * x % t, j = ro(I, i) * v % t, H = ro(j, _c) * d % t, L = ro(H, o) * w % t, D = ro(L, n) * u % t, O = ro(D, si);
  if (O * O % t !== e)
    throw new Error("Cannot find square root");
  return O;
}
function uc(e, t = fn.P) {
  if (e === en || t <= en)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = Ge(e, t), r = t, s = en, o = An;
  for (; n !== en; ) {
    const a = r / n, u = r % n, d = s - o * a;
    r = n, n = u, s = o, o = d;
  }
  if (r !== An)
    throw new Error("invert: does not exist");
  return Ge(s, t);
}
function vv(e, t = fn.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === en ? o : (n[a] = o, Ge(o * i, t)), An), s = uc(r, t);
  return e.reduceRight((o, i, a) => i === en ? o : (n[a] = Ge(o * n[a], t), Ge(o * i, t)), s), n;
}
function kv(e) {
  const t = e.length * 8 - qi * 8, n = Zr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function tp(e, t = !1) {
  const n = kv(e);
  if (t)
    return n;
  const { n: r } = fn;
  return n >= r ? n - r : n;
}
let Ra, Mc;
class jw {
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
    return Mc(this.k, ...t);
  }
  checkSync() {
    if (typeof Mc != "function")
      throw new ep("hmacSha256Sync needs to be set");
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
    return ri(...n);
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
    return ri(...n);
  }
}
function Ya(e) {
  return en < e && e < fn.n;
}
function au(e) {
  return en < e && e < fn.P;
}
function Rw(e, t, n, r = !0) {
  const { n: s } = fn, o = tp(e, !0);
  if (!Ya(o))
    return;
  const i = uc(o, s), a = Vt.BASE.multiply(o), u = Ge(a.x, s);
  if (u === en)
    return;
  const d = Ge(i * Ge(t + n * u, s), s);
  if (d === en)
    return;
  let f = new Jr(u, d), l = (a.x === f.r ? 0 : 2) | Number(a.y & An);
  return r && f.hasHighS() && (f = f.normalizeS(), l ^= 1), { sig: f, recovery: l };
}
function Ki(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * qi)
      throw new Error("Expected 32 bytes of private key");
    t = xu(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== qi)
      throw new Error("Expected 32 bytes of private key");
    t = Zr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ya(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function np(e) {
  return e instanceof Vt ? (e.assertValidity(), e) : Vt.fromHex(e);
}
function zw(e) {
  if (e instanceof Jr)
    return e.assertValidity(), e;
  try {
    return Jr.fromDER(e);
  } catch {
    return Jr.fromCompact(e);
  }
}
function nl(e, t = !1) {
  return Vt.fromPrivateKey(e).toRawBytes(t);
}
function Av(e, t, n, r = !1) {
  return Vt.fromSignature(e, t, n).toRawBytes(r);
}
function bg(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === bu || r === Su : n ? r === bu * 2 || r === Su * 2 : e instanceof Vt;
}
function rp(e, t, n = !1) {
  if (bg(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!bg(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = np(t);
  return r.assertValidity(), r.multiply(Ki(e)).toRawBytes(n);
}
function Vw(e) {
  const t = e.length > $o ? e.slice(0, $o) : e;
  return Zr(t);
}
function Ev(e) {
  const t = Vw(e), n = Ge(t, fn.n);
  return Xw(n < en ? t : n);
}
function Xw(e) {
  return Ka(e);
}
function Gw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Yo(e), s = Ki(t), o = [Xw(s), Ev(r)];
  if (n != null) {
    n === !0 && (n = Dn.randomBytes($o));
    const u = Yo(n);
    if (u.length !== $o)
      throw new Error(`sign: Expected ${$o} bytes of extra data`);
    o.push(u);
  }
  const i = ri(...o), a = Vw(r);
  return { seed: i, m: a, d: s };
}
function qw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function $v(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Gw(e, t, n.extraEntropy), i = new jw(Fw, qi);
  await i.reseed(r);
  let a;
  for (; !(a = Rw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return qw(a, n);
}
function Ju(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Gw(e, t, n.extraEntropy), i = new jw(Fw, qi);
  i.reseedSync(r);
  let a;
  for (; !(a = Rw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return qw(a, n);
}
const Iv = { strict: !0 };
function Lv(e, t, n, r = Iv) {
  let s;
  try {
    s = zw(e), t = Yo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = tp(t);
  let u;
  try {
    u = np(n);
  } catch {
    return !1;
  }
  const { n: d } = fn, f = uc(i, d), l = Ge(a * f, d), g = Ge(o * f, d), w = Vt.BASE.multiplyAndAddUnsafe(u, l, g);
  return w ? Ge(w.x, d) === o : !1;
}
function vu(e) {
  return Ge(Zr(e), fn.n);
}
class Wa {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Yo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Zr(n.subarray(0, 32)), s = Zr(n.subarray(32, 64));
    return new Wa(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!au(t) || !Ya(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return li(this.r) + li(this.s);
  }
  toRawBytes() {
    return ui(this.toHex());
  }
}
function Cv(e) {
  return Vt.fromPrivateKey(e).toRawX();
}
class Kw {
  constructor(t, n, r = Dn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Yo(t);
    const { x: s, scalar: o } = this.getScalar(Ki(n));
    if (this.px = s, this.d = o, this.rand = Yo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = Vt.fromPrivateKey(t), r = n.hasEvenY() ? t : fn.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return Ka(t ^ Zr(n));
  }
  finalizeNonce(t) {
    const n = Ge(Zr(t), fn.n);
    if (n === en)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new Wa(t.x, Ge(n + r * s, fn.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHash, i = this.initNonce(n, await o(ti.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(await o(ti.nonce, i, r, t)), f = vu(await o(ti.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return await Jw(l, t, r) || this.error(), l;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHashSync, i = this.initNonce(n, o(ti.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(o(ti.nonce, i, r, t)), f = vu(o(ti.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return Zw(l, t, r) || this.error(), l;
  }
}
async function Tv(e, t, n) {
  return new Kw(e, t, n).calc();
}
function Nv(e, t, n) {
  return new Kw(e, t, n).calcSync();
}
function Yw(e, t, n) {
  const r = e instanceof Wa, s = r ? e : Wa.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Yo(t),
    P: np(n)
  };
}
function Ww(e, t, n, r) {
  const s = Vt.BASE.multiplyAndAddUnsafe(t, Ki(n), Ge(-r, fn.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function Jw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Yw(e, t, n), a = vu(await Dn.taggedHash(ti.challenge, Ka(r), i.toRawX(), o));
    return Ww(r, i, s, a);
  } catch {
    return !1;
  }
}
function Zw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Yw(e, t, n), a = vu(Dn.taggedHashSync(ti.challenge, Ka(r), i.toRawX(), o));
    return Ww(r, i, s, a);
  } catch (r) {
    if (r instanceof ep)
      throw r;
    return !1;
  }
}
const Bv = {
  Signature: Wa,
  getPublicKey: Cv,
  sign: Tv,
  verify: Jw,
  signSync: Nv,
  verifySync: Zw
};
Vt.BASE._setWindowSize(8);
const jr = {
  node: Dw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, ti = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, bl = {}, Dn = {
  bytesToHex: qa,
  hexToBytes: ui,
  concatBytes: ri,
  mod: Ge,
  invert: uc,
  isValidPrivateKey(e) {
    try {
      return Ki(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ka,
  _normalizePrivateKey: Ki,
  hashToPrivateKey: (e) => {
    e = Yo(e);
    const t = qi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Ge(Zr(e), fn.n - An) + An;
    return Ka(n);
  },
  randomBytes: (e = 32) => {
    if (jr.web)
      return jr.web.getRandomValues(new Uint8Array(e));
    if (jr.node) {
      const { randomBytes: t } = jr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Dn.hashToPrivateKey(Dn.randomBytes(qi + 8)),
  precompute(e = 8, t = Vt.BASE) {
    const n = t === Vt.BASE ? t : new Vt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(_c), n;
  },
  sha256: async (...e) => {
    if (jr.web) {
      const t = await jr.web.subtle.digest("SHA-256", ri(...e));
      return new Uint8Array(t);
    } else if (jr.node) {
      const { createHash: t } = jr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (jr.web) {
      const n = await jr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = ri(...t), s = await jr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (jr.node) {
      const { createHmac: n } = jr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = bl[e];
    if (n === void 0) {
      const r = await Dn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ri(r, r), bl[e] = n;
    }
    return Dn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof Ra != "function")
      throw new ep("sha256Sync is undefined, you need to set it");
    let n = bl[e];
    if (n === void 0) {
      const r = Ra(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ri(r, r), bl[e] = n;
    }
    return Ra(n, ...t);
  },
  _JacobianPoint: sn
};
Object.defineProperties(Dn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Ra;
    },
    set(e) {
      Ra || (Ra = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Mc;
    },
    set(e) {
      Mc || (Mc = e);
    }
  }
});
const _v = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: fn,
  Point: Vt,
  Signature: Jr,
  getPublicKey: nl,
  getSharedSecret: rp,
  recoverPublicKey: Av,
  schnorr: Bv,
  sign: $v,
  signSync: Ju,
  utils: Dn,
  verify: Lv
}, Symbol.toStringTag, { value: "Module" }));
var rl = {};
rl.byteLength = Uv;
var Mv = rl.toByteArray = Fv, Pv = rl.fromByteArray = zv, Ro = [], so = [], Hv = typeof Uint8Array < "u" ? Uint8Array : Array, jd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var $a = 0, Ov = jd.length; $a < Ov; ++$a)
  Ro[$a] = jd[$a], so[jd.charCodeAt($a)] = $a;
so[45] = 62;
so[95] = 63;
function Qw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Uv(e) {
  var t = Qw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function Dv(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Fv(e) {
  var t, n = Qw(e), r = n[0], s = n[1], o = new Hv(Dv(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, u;
  for (u = 0; u < a; u += 4)
    t = so[e.charCodeAt(u)] << 18 | so[e.charCodeAt(u + 1)] << 12 | so[e.charCodeAt(u + 2)] << 6 | so[e.charCodeAt(u + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = so[e.charCodeAt(u)] << 2 | so[e.charCodeAt(u + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = so[e.charCodeAt(u)] << 10 | so[e.charCodeAt(u + 1)] << 4 | so[e.charCodeAt(u + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function jv(e) {
  return Ro[e >> 18 & 63] + Ro[e >> 12 & 63] + Ro[e >> 6 & 63] + Ro[e & 63];
}
function Rv(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(jv(r));
  return s.join("");
}
function zv(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Rv(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    Ro[t >> 2] + Ro[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    Ro[t >> 10] + Ro[t >> 4 & 63] + Ro[t << 2 & 63] + "="
  )), s.join("");
}
function Vv() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Xv = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Gv() {
  if (Vv())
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
    throw new Error(Xv);
  }
}
class qv {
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
class Kv {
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
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), u = await this.subtleCrypto.encrypt({ name: o, iv: r }, a, s);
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
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), u = await this.subtleCrypto.decrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(u);
  }
}
async function eb() {
  const e = await Gv();
  return e.name === "subtleCrypto" ? new Kv(e.lib) : new qv(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Yv(e) {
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
  var i = e.length, a = e.charAt(0), u = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function f(w) {
    if (w instanceof Uint8Array || (ArrayBuffer.isView(w) ? w = new Uint8Array(w.buffer, w.byteOffset, w.byteLength) : Array.isArray(w) && (w = Uint8Array.from(w))), !(w instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (w.length === 0)
      return "";
    for (var v = 0, x = 0, I = 0, j = w.length; I !== j && w[I] === 0; )
      I++, v++;
    for (var H = (j - I) * d + 1 >>> 0, L = new Uint8Array(H); I !== j; ) {
      for (var D = w[I], O = 0, U = H - 1; (D !== 0 || O < x) && U !== -1; U--, O++)
        D += 256 * L[U] >>> 0, L[U] = D % i >>> 0, D = D / i >>> 0;
      if (D !== 0)
        throw new Error("Non-zero carry");
      x = O, I++;
    }
    for (var se = H - x; se !== H && L[se] === 0; )
      se++;
    for (var Q = a.repeat(v); se < H; ++se)
      Q += e.charAt(L[se]);
    return Q;
  }
  function l(w) {
    if (typeof w != "string")
      throw new TypeError("Expected String");
    if (w.length === 0)
      return new Uint8Array();
    for (var v = 0, x = 0, I = 0; w[v] === a; )
      x++, v++;
    for (var j = (w.length - v) * u + 1 >>> 0, H = new Uint8Array(j); w[v]; ) {
      var L = w.charCodeAt(v);
      if (L > 255)
        return;
      var D = t[L];
      if (D === 255)
        return;
      for (var O = 0, U = j - 1; (D !== 0 || O < I) && U !== -1; U--, O++)
        D += i * H[U] >>> 0, H[U] = D % 256 >>> 0, D = D / 256 >>> 0;
      if (D !== 0)
        throw new Error("Non-zero carry");
      I = O, v++;
    }
    for (var se = j - I; se !== j && H[se] === 0; )
      se++;
    for (var Q = new Uint8Array(x + (j - se)), W = x; se !== j; )
      Q[W++] = H[se++];
    return Q;
  }
  function g(w) {
    var v = l(w);
    if (v)
      return v;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: l,
    decode: g
  };
}
var tb = Yv;
const Wv = tb, Jv = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Zv = Wv(Jv);
const Qv = /* @__PURE__ */ Aw(Zv), ek = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), nb = Uint8Array.from({ length: 16 }, (e, t) => t), tk = nb.map((e) => (9 * e + 5) % 16);
let op = [nb], sp = [tk];
for (let e = 0; e < 4; e++)
  for (let t of [op, sp])
    t.push(t[e].map((n) => ek[n]));
const rb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), nk = op.map((e, t) => e.map((n) => rb[t][n])), rk = sp.map((e, t) => e.map((n) => rb[t][n])), ok = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), sk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Sl = (e, t) => e << t | e >>> 32 - t;
function Sg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const xl = new Uint32Array(16);
let ik = class extends Qh {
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
      xl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, x = ok[w], I = sk[w], j = op[w], H = sp[w], L = nk[w], D = rk[w];
      for (let O = 0; O < 16; O++) {
        const U = Sl(r + Sg(w, o, a, d) + xl[j[O]] + x, L[O]) + l | 0;
        r = l, l = d, d = Sl(a, 10) | 0, a = o, o = U;
      }
      for (let O = 0; O < 16; O++) {
        const U = Sl(s + Sg(v, i, u, f) + xl[H[O]] + I, D[O]) + g | 0;
        s = g, g = f, f = Sl(u, 10) | 0, u = i, i = U;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    xl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const ak = aa(() => new ik());
function ck(e) {
  return ak(e);
}
const vl = BigInt(2 ** 32 - 1), zf = BigInt(32);
function ob(e, t = !1) {
  return t ? { h: Number(e & vl), l: Number(e >> zf & vl) } : { h: Number(e >> zf & vl) | 0, l: Number(e & vl) | 0 };
}
function lk(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = ob(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const uk = (e, t) => BigInt(e >>> 0) << zf | BigInt(t >>> 0), dk = (e, t, n) => e >>> n, fk = (e, t, n) => e << 32 - n | t >>> n, hk = (e, t, n) => e >>> n | t << 32 - n, pk = (e, t, n) => e << 32 - n | t >>> n, gk = (e, t, n) => e << 64 - n | t >>> n - 32, yk = (e, t, n) => e >>> n - 32 | t << 64 - n, mk = (e, t) => t, wk = (e, t) => e, bk = (e, t, n) => e << n | t >>> 32 - n, Sk = (e, t, n) => t << n | e >>> 32 - n, xk = (e, t, n) => t << n - 32 | e >>> 64 - n, vk = (e, t, n) => e << n - 32 | t >>> 64 - n;
function kk(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Ak = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Ek = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, $k = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Ik = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Lk = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Ck = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Pt = {
  fromBig: ob,
  split: lk,
  toBig: uk,
  shrSH: dk,
  shrSL: fk,
  rotrSH: hk,
  rotrSL: pk,
  rotrBH: gk,
  rotrBL: yk,
  rotr32H: mk,
  rotr32L: wk,
  rotlSH: bk,
  rotlSL: Sk,
  rotlBH: xk,
  rotlBL: vk,
  add: kk,
  add3L: Ak,
  add3H: Ek,
  add4L: $k,
  add4H: Ik,
  add5H: Ck,
  add5L: Lk
}, [Tk, Nk] = Pt.split([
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
let Zu = class extends Qh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: v, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let L = 0; L < 16; L++, n += 4)
      Bs[L] = t.getUint32(n), _s[L] = t.getUint32(n += 4);
    for (let L = 16; L < 80; L++) {
      const D = Bs[L - 15] | 0, O = _s[L - 15] | 0, U = Pt.rotrSH(D, O, 1) ^ Pt.rotrSH(D, O, 8) ^ Pt.shrSH(D, O, 7), se = Pt.rotrSL(D, O, 1) ^ Pt.rotrSL(D, O, 8) ^ Pt.shrSL(D, O, 7), Q = Bs[L - 2] | 0, W = _s[L - 2] | 0, b = Pt.rotrSH(Q, W, 19) ^ Pt.rotrBH(Q, W, 61) ^ Pt.shrSH(Q, W, 6), E = Pt.rotrSL(Q, W, 19) ^ Pt.rotrBL(Q, W, 61) ^ Pt.shrSL(Q, W, 6), Y = Pt.add4L(se, E, _s[L - 7], _s[L - 16]), R = Pt.add4H(Y, U, b, Bs[L - 7], Bs[L - 16]);
      Bs[L] = R | 0, _s[L] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: v, Gh: x, Gl: I, Hh: j, Hl: H } = this;
    for (let L = 0; L < 80; L++) {
      const D = Pt.rotrSH(l, g, 14) ^ Pt.rotrSH(l, g, 18) ^ Pt.rotrBH(l, g, 41), O = Pt.rotrSL(l, g, 14) ^ Pt.rotrSL(l, g, 18) ^ Pt.rotrBL(l, g, 41), U = l & w ^ ~l & x, se = g & v ^ ~g & I, Q = Pt.add5L(H, O, se, Nk[L], _s[L]), W = Pt.add5H(Q, j, D, U, Tk[L], Bs[L]), b = Q | 0, E = Pt.rotrSH(r, s, 28) ^ Pt.rotrBH(r, s, 34) ^ Pt.rotrBH(r, s, 39), Y = Pt.rotrSL(r, s, 28) ^ Pt.rotrBL(r, s, 34) ^ Pt.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      j = x | 0, H = I | 0, x = w | 0, I = v | 0, w = l | 0, v = g | 0, { h: l, l: g } = Pt.add(d | 0, f | 0, W | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const re = Pt.add3L(b, Y, ne);
      r = Pt.add3H(re, W, E, R), s = re | 0;
    }
    ({ h: r, l: s } = Pt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Pt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Pt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Pt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Pt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: v } = Pt.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: x, l: I } = Pt.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: j, l: H } = Pt.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, v, x, I, j, H);
  }
  roundClean() {
    Bs.fill(0), _s.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Bk = class extends Zu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, _k = class extends Zu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Mk = class extends Zu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Pk = aa(() => new Zu());
aa(() => new Bk());
aa(() => new _k());
aa(() => new Mk());
function sb(e) {
  return Ga(e);
}
function Hk(e) {
  return Pk(e);
}
const Ok = 0;
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Wu.create(Ga, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Uk() {
  return ut(Dn.randomPrivateKey());
}
function Dk(e) {
  const t = Ga(Ga(e));
  return Qv.encode(Ko(e, t).slice(0, e.length + 4));
}
function Fk(e, t) {
  return Dk(Ko(new Uint8Array([e]), t.slice(0, 20)));
}
function ib(e, t = Ok) {
  const n = typeof e == "string" ? nn(e) : e, r = ck(sb(n));
  return Fk(t, r);
}
function ab(e) {
  const t = Jh(e);
  return ut(nl(t.slice(0, 32), !0));
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Wu.create(Ga, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var ku;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(ku || (ku = {}));
async function jk(e, t, n) {
  return await (await eb()).encrypt("aes-256-cbc", t, e, n);
}
async function Rk(e, t, n) {
  return await (await eb()).decrypt("aes-256-cbc", t, e, n);
}
function cb(e, t) {
  return Wu(Ga, e, t);
}
function zk(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function lb(e) {
  const t = Hk(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function Vk(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function Xk(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: ku.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: ku.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !Vk(e))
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
async function Gk(e, t, n, r) {
  const s = Xk(e);
  if (!s.result)
    throw s;
  const o = Dn.randomPrivateKey(), i = nl(o, !0);
  let a = rp(o, e, !0);
  a = a.slice(1);
  const u = lb(a), d = Dn.randomBytes(16), f = await jk(d, u.encryptionKey, t), l = Ko(d, i, f), g = cb(u.hmacKey, l);
  let w;
  if (!r || r === "hex")
    w = ut(f);
  else if (r === "base64")
    w = Pv(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: ut(d),
    ephemeralPK: ut(i),
    cipherText: w,
    mac: ut(g),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function ub(e, t) {
  if (!t.ephemeralPK)
    throw new cg("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = rp(e, n, !0);
  r = r.slice(1);
  const s = lb(r), o = nn(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = nn(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Mv(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = Ko(o, nn(n), i), u = cb(s.hmacKey, a), d = nn(t.mac);
  if (!zk(d, u))
    throw new cg("Decryption failed: failure in MAC check");
  const f = await Rk(o, s.encryptionKey, i);
  return t.wasString ? tl(f) : f;
}
function qk(e, t) {
  const n = typeof t == "string" ? ia(t) : t, r = ab(e), s = sb(n), o = Ju(s, e);
  return {
    signature: ut(o),
    publicKey: r
  };
}
async function Kk(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = ab(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? ia(e) : e, i = await Gk(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const u = qk(r, a), d = {
      signature: u.signature,
      publicKey: u.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function Yk(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return ub(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var dr = {}, Ja = {}, $r = {};
Object.defineProperty($r, "__esModule", { value: !0 });
$r.decode = $r.encode = $r.unescape = $r.escape = $r.pad = void 0;
const db = rl;
function ip(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
$r.pad = ip;
function fb(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
$r.escape = fb;
function hb(e) {
  return ip(e).replace(/-/g, "+").replace(/_/g, "/");
}
$r.unescape = hb;
function Wk(e) {
  return fb((0, db.fromByteArray)(new TextEncoder().encode(e)));
}
$r.encode = Wk;
function Jk(e) {
  return new TextDecoder().decode((0, db.toByteArray)(ip(hb(e))));
}
$r.decode = Jk;
var Qu = {}, ed = {}, pb = {}, ms = {}, td = {};
Object.defineProperty(td, "__esModule", { value: !0 });
td.crypto = void 0;
td.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = u, e.u32 = d, e.clean = f, e.createView = l, e.rotr = g, e.rotl = w, e.byteSwap = v, e.byteSwap32 = x, e.bytesToHex = H, e.hexToBytes = O, e.asyncLoop = se, e.utf8ToBytes = Q, e.bytesToUtf8 = W, e.toBytes = b, e.kdfInputToBytes = E, e.concatBytes = Y, e.checkOpts = R, e.createHasher = re, e.createOptHasher = Se, e.createXOFer = Ce, e.randomBytes = rt;
  const t = td;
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
  function a(N, M) {
    s(N);
    const le = M.outputLen;
    if (N.length < le)
      throw new Error("digestInto() expects output buffer of length at least " + le);
  }
  function u(N) {
    return new Uint8Array(N.buffer, N.byteOffset, N.byteLength);
  }
  function d(N) {
    return new Uint32Array(N.buffer, N.byteOffset, Math.floor(N.byteLength / 4));
  }
  function f(...N) {
    for (let M = 0; M < N.length; M++)
      N[M].fill(0);
  }
  function l(N) {
    return new DataView(N.buffer, N.byteOffset, N.byteLength);
  }
  function g(N, M) {
    return N << 32 - M | N >>> M;
  }
  function w(N, M) {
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
  const I = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", j = /* @__PURE__ */ Array.from({ length: 256 }, (N, M) => M.toString(16).padStart(2, "0"));
  function H(N) {
    if (s(N), I)
      return N.toHex();
    let M = "";
    for (let le = 0; le < N.length; le++)
      M += j[N[le]];
    return M;
  }
  const L = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function D(N) {
    if (N >= L._0 && N <= L._9)
      return N - L._0;
    if (N >= L.A && N <= L.F)
      return N - (L.A - 10);
    if (N >= L.a && N <= L.f)
      return N - (L.a - 10);
  }
  function O(N) {
    if (typeof N != "string")
      throw new Error("hex string expected, got " + typeof N);
    if (I)
      return Uint8Array.fromHex(N);
    const M = N.length, le = M / 2;
    if (M % 2)
      throw new Error("hex string expected, got unpadded hex of length " + M);
    const _e = new Uint8Array(le);
    for (let Be = 0, Je = 0; Be < le; Be++, Je += 2) {
      const qt = D(N.charCodeAt(Je)), Qe = D(N.charCodeAt(Je + 1));
      if (qt === void 0 || Qe === void 0) {
        const ve = N[Je] + N[Je + 1];
        throw new Error('hex string expected, got non-hex character "' + ve + '" at index ' + Je);
      }
      _e[Be] = qt * 16 + Qe;
    }
    return _e;
  }
  const U = async () => {
  };
  e.nextTick = U;
  async function se(N, M, le) {
    let _e = Date.now();
    for (let Be = 0; Be < N; Be++) {
      le(Be);
      const Je = Date.now() - _e;
      Je >= 0 && Je < M || (await (0, e.nextTick)(), _e += Je);
    }
  }
  function Q(N) {
    if (typeof N != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(N));
  }
  function W(N) {
    return new TextDecoder().decode(N);
  }
  function b(N) {
    return typeof N == "string" && (N = Q(N)), s(N), N;
  }
  function E(N) {
    return typeof N == "string" && (N = Q(N)), s(N), N;
  }
  function Y(...N) {
    let M = 0;
    for (let _e = 0; _e < N.length; _e++) {
      const Be = N[_e];
      s(Be), M += Be.length;
    }
    const le = new Uint8Array(M);
    for (let _e = 0, Be = 0; _e < N.length; _e++) {
      const Je = N[_e];
      le.set(Je, Be), Be += Je.length;
    }
    return le;
  }
  function R(N, M) {
    if (M !== void 0 && {}.toString.call(M) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(N, M);
  }
  class ne {
  }
  e.Hash = ne;
  function re(N) {
    const M = (_e) => N().update(b(_e)).digest(), le = N();
    return M.outputLen = le.outputLen, M.blockLen = le.blockLen, M.create = () => N(), M;
  }
  function Se(N) {
    const M = (_e, Be) => N(Be).update(b(_e)).digest(), le = N({});
    return M.outputLen = le.outputLen, M.blockLen = le.blockLen, M.create = (_e) => N(_e), M;
  }
  function Ce(N) {
    const M = (_e, Be) => N(Be).update(b(_e)).digest(), le = N({});
    return M.outputLen = le.outputLen, M.blockLen = le.blockLen, M.create = (_e) => N(_e), M;
  }
  e.wrapConstructor = re, e.wrapConstructorWithOpts = Se, e.wrapXOFConstructorWithOpts = Ce;
  function rt(N = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(N));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(N));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(ms);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = ms;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const a = (0, t.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const u = this.blockLen, d = new Uint8Array(u);
      d.set(a.length > u ? o.create().update(a).digest() : a);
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
      const { oHash: i, iHash: a, finished: u, destroyed: d, blockLen: f, outputLen: l } = this;
      return o = o, o.finished = u, o.destroyed = d, o.blockLen = f, o.outputLen = l, o.oHash = i._cloneInto(o.oHash), o.iHash = a._cloneInto(o.iHash), o;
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
})(pb);
var Yr = {}, yn = {}, Ir = {};
Object.defineProperty(Ir, "__esModule", { value: !0 });
Ir.SHA512_IV = Ir.SHA384_IV = Ir.SHA224_IV = Ir.SHA256_IV = Ir.HashMD = void 0;
Ir.setBigUint64 = gb;
Ir.Chi = Zk;
Ir.Maj = Qk;
const Ho = ms;
function gb(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function Zk(e, t, n) {
  return e & t ^ ~e & n;
}
function Qk(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let eA = class extends Ho.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, Ho.createView)(this.buffer);
  }
  update(t) {
    (0, Ho.aexists)(this), t = (0, Ho.toBytes)(t), (0, Ho.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = (0, Ho.createView)(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, Ho.aexists)(this), (0, Ho.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Ho.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    gb(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, Ho.createView)(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
Ir.HashMD = eA;
Ir.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
Ir.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
Ir.SHA384_IV = Uint32Array.from([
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
Ir.SHA512_IV = Uint32Array.from([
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
$t.add = Tb;
$t.fromBig = ap;
$t.split = yb;
const kl = /* @__PURE__ */ BigInt(2 ** 32 - 1), Vf = /* @__PURE__ */ BigInt(32);
function ap(e, t = !1) {
  return t ? { h: Number(e & kl), l: Number(e >> Vf & kl) } : { h: Number(e >> Vf & kl) | 0, l: Number(e & kl) | 0 };
}
function yb(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = ap(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const mb = (e, t) => BigInt(e >>> 0) << Vf | BigInt(t >>> 0);
$t.toBig = mb;
const wb = (e, t, n) => e >>> n;
$t.shrSH = wb;
const bb = (e, t, n) => e << 32 - n | t >>> n;
$t.shrSL = bb;
const Sb = (e, t, n) => e >>> n | t << 32 - n;
$t.rotrSH = Sb;
const xb = (e, t, n) => e << 32 - n | t >>> n;
$t.rotrSL = xb;
const vb = (e, t, n) => e << 64 - n | t >>> n - 32;
$t.rotrBH = vb;
const kb = (e, t, n) => e >>> n - 32 | t << 64 - n;
$t.rotrBL = kb;
const Ab = (e, t) => t;
$t.rotr32H = Ab;
const Eb = (e, t) => e;
$t.rotr32L = Eb;
const $b = (e, t, n) => e << n | t >>> 32 - n;
$t.rotlSH = $b;
const Ib = (e, t, n) => t << n | e >>> 32 - n;
$t.rotlSL = Ib;
const Lb = (e, t, n) => t << n - 32 | e >>> 64 - n;
$t.rotlBH = Lb;
const Cb = (e, t, n) => e << n - 32 | t >>> 64 - n;
$t.rotlBL = Cb;
function Tb(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Nb = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
$t.add3L = Nb;
const Bb = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
$t.add3H = Bb;
const _b = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
$t.add4L = _b;
const Mb = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
$t.add4H = Mb;
const Pb = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
$t.add5L = Pb;
const Hb = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
$t.add5H = Hb;
const tA = {
  fromBig: ap,
  split: yb,
  toBig: mb,
  shrSH: wb,
  shrSL: bb,
  rotrSH: Sb,
  rotrSL: xb,
  rotrBH: vb,
  rotrBL: kb,
  rotr32H: Ab,
  rotr32L: Eb,
  rotlSH: $b,
  rotlSL: Ib,
  rotlBH: Lb,
  rotlBL: Cb,
  add: Tb,
  add3L: Nb,
  add3H: Bb,
  add4L: _b,
  add4H: Mb,
  add5H: Hb,
  add5L: Pb
};
$t.default = tA;
Object.defineProperty(yn, "__esModule", { value: !0 });
yn.sha512_224 = yn.sha512_256 = yn.sha384 = yn.sha512 = yn.sha224 = yn.sha256 = yn.SHA512_256 = yn.SHA512_224 = yn.SHA384 = yn.SHA512 = yn.SHA224 = yn.SHA256 = void 0;
const lt = Ir, Ht = $t, Xn = ms, nA = /* @__PURE__ */ Uint32Array.from([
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
let cp = class extends lt.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = lt.SHA256_IV[0] | 0, this.B = lt.SHA256_IV[1] | 0, this.C = lt.SHA256_IV[2] | 0, this.D = lt.SHA256_IV[3] | 0, this.E = lt.SHA256_IV[4] | 0, this.F = lt.SHA256_IV[5] | 0, this.G = lt.SHA256_IV[6] | 0, this.H = lt.SHA256_IV[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ms[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ms[l - 15], w = Ms[l - 2], v = (0, Xn.rotr)(g, 7) ^ (0, Xn.rotr)(g, 18) ^ g >>> 3, x = (0, Xn.rotr)(w, 17) ^ (0, Xn.rotr)(w, 19) ^ w >>> 10;
      Ms[l] = x + Ms[l - 7] + v + Ms[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = (0, Xn.rotr)(a, 6) ^ (0, Xn.rotr)(a, 11) ^ (0, Xn.rotr)(a, 25), w = f + g + (0, lt.Chi)(a, u, d) + nA[l] + Ms[l] | 0, x = ((0, Xn.rotr)(r, 2) ^ (0, Xn.rotr)(r, 13) ^ (0, Xn.rotr)(r, 22)) + (0, lt.Maj)(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    (0, Xn.clean)(Ms);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Xn.clean)(this.buffer);
  }
};
yn.SHA256 = cp;
let Ob = class extends cp {
  constructor() {
    super(28), this.A = lt.SHA224_IV[0] | 0, this.B = lt.SHA224_IV[1] | 0, this.C = lt.SHA224_IV[2] | 0, this.D = lt.SHA224_IV[3] | 0, this.E = lt.SHA224_IV[4] | 0, this.F = lt.SHA224_IV[5] | 0, this.G = lt.SHA224_IV[6] | 0, this.H = lt.SHA224_IV[7] | 0;
  }
};
yn.SHA224 = Ob;
const Ub = Ht.split([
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
].map((e) => BigInt(e))), rA = Ub[0], oA = Ub[1], Ps = /* @__PURE__ */ new Uint32Array(80), Hs = /* @__PURE__ */ new Uint32Array(80);
let ol = class extends lt.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = lt.SHA512_IV[0] | 0, this.Al = lt.SHA512_IV[1] | 0, this.Bh = lt.SHA512_IV[2] | 0, this.Bl = lt.SHA512_IV[3] | 0, this.Ch = lt.SHA512_IV[4] | 0, this.Cl = lt.SHA512_IV[5] | 0, this.Dh = lt.SHA512_IV[6] | 0, this.Dl = lt.SHA512_IV[7] | 0, this.Eh = lt.SHA512_IV[8] | 0, this.El = lt.SHA512_IV[9] | 0, this.Fh = lt.SHA512_IV[10] | 0, this.Fl = lt.SHA512_IV[11] | 0, this.Gh = lt.SHA512_IV[12] | 0, this.Gl = lt.SHA512_IV[13] | 0, this.Hh = lt.SHA512_IV[14] | 0, this.Hl = lt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: v, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let L = 0; L < 16; L++, n += 4)
      Ps[L] = t.getUint32(n), Hs[L] = t.getUint32(n += 4);
    for (let L = 16; L < 80; L++) {
      const D = Ps[L - 15] | 0, O = Hs[L - 15] | 0, U = Ht.rotrSH(D, O, 1) ^ Ht.rotrSH(D, O, 8) ^ Ht.shrSH(D, O, 7), se = Ht.rotrSL(D, O, 1) ^ Ht.rotrSL(D, O, 8) ^ Ht.shrSL(D, O, 7), Q = Ps[L - 2] | 0, W = Hs[L - 2] | 0, b = Ht.rotrSH(Q, W, 19) ^ Ht.rotrBH(Q, W, 61) ^ Ht.shrSH(Q, W, 6), E = Ht.rotrSL(Q, W, 19) ^ Ht.rotrBL(Q, W, 61) ^ Ht.shrSL(Q, W, 6), Y = Ht.add4L(se, E, Hs[L - 7], Hs[L - 16]), R = Ht.add4H(Y, U, b, Ps[L - 7], Ps[L - 16]);
      Ps[L] = R | 0, Hs[L] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: v, Gh: x, Gl: I, Hh: j, Hl: H } = this;
    for (let L = 0; L < 80; L++) {
      const D = Ht.rotrSH(l, g, 14) ^ Ht.rotrSH(l, g, 18) ^ Ht.rotrBH(l, g, 41), O = Ht.rotrSL(l, g, 14) ^ Ht.rotrSL(l, g, 18) ^ Ht.rotrBL(l, g, 41), U = l & w ^ ~l & x, se = g & v ^ ~g & I, Q = Ht.add5L(H, O, se, oA[L], Hs[L]), W = Ht.add5H(Q, j, D, U, rA[L], Ps[L]), b = Q | 0, E = Ht.rotrSH(r, s, 28) ^ Ht.rotrBH(r, s, 34) ^ Ht.rotrBH(r, s, 39), Y = Ht.rotrSL(r, s, 28) ^ Ht.rotrBL(r, s, 34) ^ Ht.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      j = x | 0, H = I | 0, x = w | 0, I = v | 0, w = l | 0, v = g | 0, { h: l, l: g } = Ht.add(d | 0, f | 0, W | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const re = Ht.add3L(b, Y, ne);
      r = Ht.add3H(re, W, E, R), s = re | 0;
    }
    ({ h: r, l: s } = Ht.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ht.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ht.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ht.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ht.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: v } = Ht.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: x, l: I } = Ht.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: j, l: H } = Ht.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, v, x, I, j, H);
  }
  roundClean() {
    (0, Xn.clean)(Ps, Hs);
  }
  destroy() {
    (0, Xn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
yn.SHA512 = ol;
let Db = class extends ol {
  constructor() {
    super(48), this.Ah = lt.SHA384_IV[0] | 0, this.Al = lt.SHA384_IV[1] | 0, this.Bh = lt.SHA384_IV[2] | 0, this.Bl = lt.SHA384_IV[3] | 0, this.Ch = lt.SHA384_IV[4] | 0, this.Cl = lt.SHA384_IV[5] | 0, this.Dh = lt.SHA384_IV[6] | 0, this.Dl = lt.SHA384_IV[7] | 0, this.Eh = lt.SHA384_IV[8] | 0, this.El = lt.SHA384_IV[9] | 0, this.Fh = lt.SHA384_IV[10] | 0, this.Fl = lt.SHA384_IV[11] | 0, this.Gh = lt.SHA384_IV[12] | 0, this.Gl = lt.SHA384_IV[13] | 0, this.Hh = lt.SHA384_IV[14] | 0, this.Hl = lt.SHA384_IV[15] | 0;
  }
};
yn.SHA384 = Db;
const gr = /* @__PURE__ */ Uint32Array.from([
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
]), yr = /* @__PURE__ */ Uint32Array.from([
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
let Fb = class extends ol {
  constructor() {
    super(28), this.Ah = gr[0] | 0, this.Al = gr[1] | 0, this.Bh = gr[2] | 0, this.Bl = gr[3] | 0, this.Ch = gr[4] | 0, this.Cl = gr[5] | 0, this.Dh = gr[6] | 0, this.Dl = gr[7] | 0, this.Eh = gr[8] | 0, this.El = gr[9] | 0, this.Fh = gr[10] | 0, this.Fl = gr[11] | 0, this.Gh = gr[12] | 0, this.Gl = gr[13] | 0, this.Hh = gr[14] | 0, this.Hl = gr[15] | 0;
  }
};
yn.SHA512_224 = Fb;
let jb = class extends ol {
  constructor() {
    super(32), this.Ah = yr[0] | 0, this.Al = yr[1] | 0, this.Bh = yr[2] | 0, this.Bl = yr[3] | 0, this.Ch = yr[4] | 0, this.Cl = yr[5] | 0, this.Dh = yr[6] | 0, this.Dl = yr[7] | 0, this.Eh = yr[8] | 0, this.El = yr[9] | 0, this.Fh = yr[10] | 0, this.Fl = yr[11] | 0, this.Gh = yr[12] | 0, this.Gl = yr[13] | 0, this.Hh = yr[14] | 0, this.Hl = yr[15] | 0;
  }
};
yn.SHA512_256 = jb;
yn.sha256 = (0, Xn.createHasher)(() => new cp());
yn.sha224 = (0, Xn.createHasher)(() => new Ob());
yn.sha512 = (0, Xn.createHasher)(() => new ol());
yn.sha384 = (0, Xn.createHasher)(() => new Db());
yn.sha512_256 = (0, Xn.createHasher)(() => new jb());
yn.sha512_224 = (0, Xn.createHasher)(() => new Fb());
Object.defineProperty(Yr, "__esModule", { value: !0 });
Yr.sha224 = Yr.SHA224 = Yr.sha256 = Yr.SHA256 = void 0;
const nd = yn;
Yr.SHA256 = nd.SHA256;
Yr.sha256 = nd.sha256;
Yr.SHA224 = nd.SHA224;
Yr.sha224 = nd.sha224;
const sA = /* @__PURE__ */ Ew(_v);
var Za = {};
Object.defineProperty(Za, "__esModule", { value: !0 });
Za.joseToDer = Za.derToJose = void 0;
const Rb = rl, zb = $r;
function Rd(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const iA = {
  ES256: Rd(256),
  ES384: Rd(384),
  ES512: Rd(521)
};
function Vb(e) {
  const t = iA[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const Au = 128, Xb = 0, aA = 32, cA = 16, lA = 2, Gb = cA | aA | Xb << 6, Eu = lA | Xb << 6;
function qb(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, Rb.toByteArray)((0, zb.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function uA(e, t) {
  const n = qb(e), r = Vb(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Gb)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Au | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Eu)
    throw new Error('Could not find expected "int" for "r"');
  const u = n[i++];
  if (o - i - 2 < u)
    throw new Error(`"r" specified length of "${u}", only "${o - i - 2}" available`);
  if (s < u)
    throw new Error(`"r" specified length of "${u}", max of "${s}" is acceptable`);
  const d = i;
  if (i += u, n[i++] !== Eu)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const l = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - u, w = r - f, v = new Uint8Array(g + u + w + f);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-g, 0), d + u), i), i = r;
  for (const x = i; i < x + w; ++i)
    v[i] = 0;
  return v.set(n.subarray(l + Math.max(-w, 0), l + f), i), (0, zb.escape)((0, Rb.fromByteArray)(v));
}
Za.derToJose = uA;
function xg(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= Au && --r, r;
}
function dA(e, t) {
  e = qb(e);
  const n = Vb(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = xg(e, 0, n), o = xg(e, n, e.length), i = n - s, a = n - o, u = 2 + i + 1 + 1 + a, d = u < Au, f = new Uint8Array((d ? 2 : 3) + u);
  let l = 0;
  return f[l++] = Gb, d ? f[l++] = u : (f[l++] = Au | 1, f[l++] = u & 255), f[l++] = Eu, f[l++] = i, s < 0 ? (f[l++] = 0, f.set(e.subarray(0, n), l), l += n) : (f.set(e.subarray(s, n), l), l += n - s), f[l++] = Eu, f[l++] = a, o < 0 ? (f[l++] = 0, f.set(e.subarray(n), l)) : f.set(e.subarray(n + o), l), f;
}
Za.joseToDer = dA;
var ps = {};
Object.defineProperty(ps, "__esModule", { value: !0 });
ps.InvalidTokenError = ps.MissingParametersError = void 0;
class fA extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
ps.MissingParametersError = fA;
class hA extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
ps.InvalidTokenError = hA;
Object.defineProperty(ed, "__esModule", { value: !0 });
ed.SECP256K1Client = void 0;
const pA = pb, gA = Yr, cu = sA, vg = Za, kg = ps, Ag = ms;
cu.utils.hmacSha256Sync = (e, ...t) => {
  const n = pA.hmac.create(gA.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Kb {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, Ag.bytesToHex)(cu.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new kg.MissingParametersError("a signing input hash and private key are all required");
    const s = cu.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Ag.bytesToHex)(s);
    if (r === "jose")
      return (0, vg.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, vg.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new kg.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return cu.verify(n, t, r, { strict: !1 });
  }
}
ed.SECP256K1Client = Kb;
Kb.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = ed;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(Qu);
var Yi = {};
const yA = /* @__PURE__ */ Ew(Dw);
var mA = Cr && Cr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (l) {
        i(l);
      }
    }
    function u(f) {
      try {
        d(r.throw(f));
      } catch (l) {
        i(l);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Yi, "__esModule", { value: !0 });
Yi.hashSha256Async = Yi.hashSha256 = void 0;
const wA = Yr;
function Yb(e) {
  return (0, wA.sha256)(e);
}
Yi.hashSha256 = Yb;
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
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Yb(e));
    }
  });
}
Yi.hashSha256Async = bA;
var SA = Cr && Cr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(f) {
      try {
        d(r.next(f));
      } catch (l) {
        i(l);
      }
    }
    function u(f) {
      try {
        d(r.throw(f));
      } catch (l) {
        i(l);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(a, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Ja, "__esModule", { value: !0 });
Ja.TokenSigner = Ja.createUnsecuredToken = void 0;
const Xf = $r, Eg = Qu, xA = ps, $g = Yi;
function Gf(e, t) {
  const n = [], r = Xf.encode(JSON.stringify(t));
  n.push(r);
  const s = Xf.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function vA(e) {
  return Gf(e, { typ: "JWT", alg: "none" }) + ".";
}
Ja.createUnsecuredToken = vA;
class kA {
  constructor(t, n) {
    if (!(t && n))
      throw new xA.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !Eg.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Eg.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = Gf(t, s), i = (0, $g.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return SA(this, void 0, void 0, function* () {
      const s = this.header(r), o = Gf(t, s), i = yield (0, $g.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Xf.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Ja.TokenSigner = kA;
var rd = {};
Object.defineProperty(rd, "__esModule", { value: !0 });
rd.TokenVerifier = void 0;
const AA = $r, Ig = Qu, EA = ps, Al = Yi;
class $A {
  constructor(t, n) {
    if (!(t && n))
      throw new EA.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !Ig.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = Ig.cryptoClients[t], this.rawPublicKey = n;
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
      return (0, Al.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Al.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), AA.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
      const u = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, u, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Al.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Al.hashSha256)(r);
      return o(i);
    }
  }
}
rd.TokenVerifier = $A;
var od = {};
Object.defineProperty(od, "__esModule", { value: !0 });
od.decodeToken = void 0;
const El = $r;
function IA(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(El.decode(t[0])), r = JSON.parse(El.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = El.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(El.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
od.decodeToken = IA;
(function(e) {
  var t = Cr && Cr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = Cr && Cr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Ja, e), n(rd, e), n(od, e), n(ps, e), n(Qu, e);
})(dr);
function LA(e) {
  return `did:btc-addr:${e}`;
}
function CA(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new ag("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new ag('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function Wb(e) {
  if (e)
    return CA(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const TA = "1.4.0";
function NA() {
  return Uk();
}
function BA(e, t, n, r = Cw.slice(), s, o = Px().getTime(), i = {}) {
  const a = (w) => {
    const v = Yh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${w}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const u = Object.assign({}, i, {
    jti: Ox(),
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
  }), d = dr.SECP256K1Client.derivePublicKey(e);
  u.public_keys = [d];
  const f = ib(d);
  return u.iss = LA(f), new dr.TokenSigner("ES256k", e).sign(u);
}
async function Lg(e, t) {
  const n = tl(nn(t)), r = JSON.parse(n), s = await ub(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function _A(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new dr.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function MA(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = Wb(t.iss);
  if (n.length === 1) {
    if (ib(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function PA(e) {
  const t = dr.decodeToken(e).payload;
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
function HA(e) {
  const t = dr.decodeToken(e).payload;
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
function OA(e) {
  const t = [
    HA(e),
    PA(e),
    _A(e),
    MA(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const Cg = "1.0.0";
class di {
  constructor(t) {
    this.version = Cg, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== Cg)
      throw new Uf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new di(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Jb {
  constructor(t) {
    if (t) {
      const n = new di(t);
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
class Tg extends Jb {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new di({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Tw("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new di({})), !0;
  }
}
class Ng extends Jb {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = Bx, !localStorage.getItem(this.key)) {
      const r = new di({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Tw("No session data was found in localStorage");
    const n = JSON.parse(t);
    return di.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new di({})), !0;
  }
}
var zc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(zc || (zc = {}));
var $u;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})($u || ($u = {}));
zc.Mainnet;
var fs;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(fs || (fs = {}));
var Vo;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Vo || (Vo = {}));
fs.Mainnet;
const Zb = {
  chainId: zc.Mainnet,
  transactionVersion: fs.Mainnet,
  peerNetworkId: $u.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Vo.MainnetSingleSig,
    multiSig: Vo.MainnetMultiSig
  },
  client: { baseUrl: Nw }
}, qf = {
  chainId: zc.Testnet,
  transactionVersion: fs.Testnet,
  peerNetworkId: $u.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Vo.TestnetSingleSig,
    multiSig: Vo.TestnetMultiSig
  },
  client: { baseUrl: Bw }
}, lu = {
  ...qf,
  addressVersion: { ...qf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: _w }
}, UA = {
  ...lu,
  addressVersion: { ...lu.addressVersion },
  client: { ...lu.client }
};
function DA(e) {
  switch (e) {
    case "mainnet":
      return Zb;
    case "testnet":
      return qf;
    case "devnet":
      return lu;
    case "mocknet":
      return UA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function Qb(e) {
  return typeof e == "string" ? DA(e) : e;
}
var Bg;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Bg || (Bg = {}));
var _g;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(_g || (_g = {}));
var So;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(So || (So = {}));
const zd = ["onChainOnly", "offChainOnly", "any"];
zd[0] + "", So.OnChainOnly, zd[1] + "", So.OffChainOnly, zd[2] + "", So.Any, So.OnChainOnly + "", So.OnChainOnly, So.OffChainOnly + "", So.OffChainOnly, So.Any + "", So.Any;
var Mg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Mg || (Mg = {}));
var Pg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Pg || (Pg = {}));
var Hg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Hg || (Hg = {}));
var us;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(us || (us = {}));
var Og;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Og || (Og = {}));
var Ug;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Ug || (Ug = {}));
var Dg;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Dg || (Dg = {}));
var Fg;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Fg || (Fg = {}));
var jg;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(jg || (jg = {}));
var Rg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Rg || (Rg = {}));
var zg;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(zg || (zg = {}));
var Vg;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Vg || (Vg = {}));
var Xg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(Xg || (Xg = {}));
function Kf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function FA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function e1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function jA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Kf(e.outputLen), Kf(e.blockLen);
}
function RA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function zA(e, t) {
  e1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Hi = {
  number: Kf,
  bool: FA,
  bytes: e1,
  hash: jA,
  exists: RA,
  output: zA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Vd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Oo = (e, t) => e << 32 - t | e >>> t, VA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!VA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function XA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function lp(e) {
  if (typeof e == "string" && (e = XA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let t1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ca(e) {
  const t = (r) => e().update(lp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let n1 = class extends t1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Hi.hash(t);
    const r = lp(n);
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
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const r1 = (e, t, n) => new n1(e, t).update(n).digest();
r1.create = (e, t) => new n1(e, t);
function GA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let up = class extends t1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Vd(this.buffer);
  }
  update(t) {
    Hi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = lp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Vd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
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
    GA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Vd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const qA = (e, t, n) => e & t ^ ~e & n, KA = (e, t, n) => e & t ^ e & n ^ t & n, YA = new Uint32Array([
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
let o1 = class extends up {
  constructor() {
    super(64, 32, 8, !1), this.A = Os[0] | 0, this.B = Os[1] | 0, this.C = Os[2] | 0, this.D = Os[3] | 0, this.E = Os[4] | 0, this.F = Os[5] | 0, this.G = Os[6] | 0, this.H = Os[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Us[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Us[l - 15], w = Us[l - 2], v = Oo(g, 7) ^ Oo(g, 18) ^ g >>> 3, x = Oo(w, 17) ^ Oo(w, 19) ^ w >>> 10;
      Us[l] = x + Us[l - 7] + v + Us[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Oo(a, 6) ^ Oo(a, 11) ^ Oo(a, 25), w = f + g + qA(a, u, d) + YA[l] + Us[l] | 0, x = (Oo(r, 2) ^ Oo(r, 13) ^ Oo(r, 22)) + KA(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Us.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, WA = class extends o1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const s1 = ca(() => new o1());
ca(() => new WA());
var la = {}, dp = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = ms;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let u = [], d = 0;
    for (let w = i.length - 1; w >= 0; w--)
      if (d < 4) {
        const v = n.indexOf(i[w]) >> d;
        let x = 0;
        w !== 0 && (x = n.indexOf(i[w - 1]));
        const I = 1 + d, j = x % (1 << I) << 5 - I, H = e.c32[v + j];
        d = I, u.unshift(H);
      } else
        d = 0;
    let f = 0;
    for (let w = 0; w < u.length && u[w] === "0"; w++)
      f++;
    u = u.slice(f);
    const l = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = l ? l[0].length : 0;
    for (let w = 0; w < g; w++)
      u.unshift(e.c32[0]);
    if (a) {
      const w = a - u.length;
      for (let v = 0; v < w; v++)
        u.unshift(e.c32[0]);
    }
    return u.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, a) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const u = i.match(`^${e.c32[0]}*`), d = u ? u[0].length : 0;
    let f = [], l = 0, g = 0;
    for (let x = i.length - 1; x >= 0; x--) {
      g === 4 && (f.unshift(n[l]), g = 0, l = 0);
      const j = (e.c32.indexOf(i[x]) << g) + l, H = n[j % 16];
      if (g += 1, l = j >> 4, l > 1 << g)
        throw new Error("Panic error in decoding.");
      f.unshift(H);
    }
    f.unshift(n[l]), f.length % 2 === 1 && f.unshift("0");
    let w = 0;
    for (let x = 0; x < f.length && f[x] === "0"; x++)
      w++;
    f = f.slice(w - w % 2);
    let v = f.join("");
    for (let x = 0; x < d; x++)
      v = `00${v}`;
    if (a) {
      const x = a * 2 - v.length;
      for (let I = 0; I < x; I += 2)
        v = `00${v}`;
    }
    return v;
  }
  e.c32decode = o;
})(dp);
var Wi = {};
Object.defineProperty(Wi, "__esModule", { value: !0 });
Wi.c32checkDecode = Wi.c32checkEncode = void 0;
const Gg = Yr, qg = ms, Pc = dp;
function i1(e) {
  const t = (0, Gg.sha256)((0, Gg.sha256)((0, qg.hexToBytes)(e)));
  return (0, qg.bytesToHex)(t.slice(0, 4));
}
function JA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = i1(`${n}${t}`), s = (0, Pc.c32encode)(`${t}${r}`);
  return `${Pc.c32[e]}${s}`;
}
Wi.c32checkEncode = JA;
function ZA(e) {
  e = (0, Pc.c32normalize)(e);
  const t = (0, Pc.c32decode)(e.slice(1)), n = e[0], r = Pc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), i1(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Wi.c32checkDecode = ZA;
var a1 = {}, Qa = {};
Object.defineProperty(Qa, "__esModule", { value: !0 });
Qa.decode = Qa.encode = void 0;
const Iu = Yr, Kg = ms, c1 = tb, l1 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function QA(e, t = "00") {
  const n = typeof e == "string" ? (0, Kg.hexToBytes)(e) : e, r = typeof t == "string" ? (0, Kg.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Iu.sha256)((0, Iu.sha256)(new Uint8Array([...r, ...n])));
  return c1(l1).encode([...r, ...n, ...s.slice(0, 4)]);
}
Qa.encode = QA;
function eE(e) {
  const t = c1(l1).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, Iu.sha256)((0, Iu.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Qa.decode = eE;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Wi, n = Qa, r = ms;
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
  function i(f, l) {
    if (!l.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(f, l)}`;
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
  function u(f, l = -1) {
    const g = n.decode(f), w = (0, r.bytesToHex)(g.data), v = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let x;
    return l < 0 ? (x = v, s[v] !== void 0 && (x = s[v])) : x = l, i(x, w);
  }
  e.b58ToC32 = u;
  function d(f, l = -1) {
    const g = a(f), w = g[0], v = g[1];
    let x;
    l < 0 ? (x = w, o[w] !== void 0 && (x = o[w])) : x = l;
    let I = x.toString(16);
    return I.length === 1 && (I = `0${I}`), n.encode(v, I);
  }
  e.c32ToB58 = d;
})(a1);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = dp;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Wi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = a1;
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
})(la);
function tE(e, t) {
  switch (t = Qb(t ?? Zb), e) {
    case us.P2PKH:
      switch (t.transactionVersion) {
        case fs.Mainnet:
          return Vo.MainnetSingleSig;
        case fs.Testnet:
          return Vo.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case us.P2SH:
    case us.P2SHNonSequential:
    case us.P2WPKH:
    case us.P2WSH:
    case us.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case fs.Mainnet:
          return Vo.MainnetMultiSig;
        case fs.Testnet:
          return Vo.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const nE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), u1 = Uint8Array.from({ length: 16 }, (e, t) => t), rE = u1.map((e) => (9 * e + 5) % 16);
let fp = [u1], hp = [rE];
for (let e = 0; e < 4; e++)
  for (let t of [fp, hp])
    t.push(t[e].map((n) => nE[n]));
const d1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), oE = fp.map((e, t) => e.map((n) => d1[t][n])), sE = hp.map((e, t) => e.map((n) => d1[t][n])), iE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), aE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), $l = (e, t) => e << t | e >>> 32 - t;
function Yg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Il = new Uint32Array(16);
let cE = class extends up {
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
      Il[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, x = iE[w], I = aE[w], j = fp[w], H = hp[w], L = oE[w], D = sE[w];
      for (let O = 0; O < 16; O++) {
        const U = $l(r + Yg(w, o, a, d) + Il[j[O]] + x, L[O]) + l | 0;
        r = l, l = d, d = $l(a, 10) | 0, a = o, o = U;
      }
      for (let O = 0; O < 16; O++) {
        const U = $l(s + Yg(v, i, u, f) + Il[H[O]] + I, D[O]) + g | 0;
        s = g, g = f, f = $l(u, 10) | 0, u = i, i = U;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Il.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const lE = ca(() => new cE()), Ll = BigInt(2 ** 32 - 1), Yf = BigInt(32);
function f1(e, t = !1) {
  return t ? { h: Number(e & Ll), l: Number(e >> Yf & Ll) } : { h: Number(e >> Yf & Ll) | 0, l: Number(e & Ll) | 0 };
}
function uE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = f1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const dE = (e, t) => BigInt(e >>> 0) << Yf | BigInt(t >>> 0), fE = (e, t, n) => e >>> n, hE = (e, t, n) => e << 32 - n | t >>> n, pE = (e, t, n) => e >>> n | t << 32 - n, gE = (e, t, n) => e << 32 - n | t >>> n, yE = (e, t, n) => e << 64 - n | t >>> n - 32, mE = (e, t, n) => e >>> n - 32 | t << 64 - n, wE = (e, t) => t, bE = (e, t) => e, SE = (e, t, n) => e << n | t >>> 32 - n, xE = (e, t, n) => t << n | e >>> 32 - n, vE = (e, t, n) => t << n - 32 | e >>> 64 - n, kE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function AE(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const EE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), $E = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, IE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), LE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, CE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), TE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ot = {
  fromBig: f1,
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
  rotlBH: vE,
  rotlBL: kE,
  add: AE,
  add3L: EE,
  add3H: $E,
  add4L: IE,
  add4H: LE,
  add5H: TE,
  add5L: CE
}, [NE, BE] = Ot.split([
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
let sd = class extends up {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: v, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let L = 0; L < 16; L++, n += 4)
      Ds[L] = t.getUint32(n), Fs[L] = t.getUint32(n += 4);
    for (let L = 16; L < 80; L++) {
      const D = Ds[L - 15] | 0, O = Fs[L - 15] | 0, U = Ot.rotrSH(D, O, 1) ^ Ot.rotrSH(D, O, 8) ^ Ot.shrSH(D, O, 7), se = Ot.rotrSL(D, O, 1) ^ Ot.rotrSL(D, O, 8) ^ Ot.shrSL(D, O, 7), Q = Ds[L - 2] | 0, W = Fs[L - 2] | 0, b = Ot.rotrSH(Q, W, 19) ^ Ot.rotrBH(Q, W, 61) ^ Ot.shrSH(Q, W, 6), E = Ot.rotrSL(Q, W, 19) ^ Ot.rotrBL(Q, W, 61) ^ Ot.shrSL(Q, W, 6), Y = Ot.add4L(se, E, Fs[L - 7], Fs[L - 16]), R = Ot.add4H(Y, U, b, Ds[L - 7], Ds[L - 16]);
      Ds[L] = R | 0, Fs[L] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: v, Gh: x, Gl: I, Hh: j, Hl: H } = this;
    for (let L = 0; L < 80; L++) {
      const D = Ot.rotrSH(l, g, 14) ^ Ot.rotrSH(l, g, 18) ^ Ot.rotrBH(l, g, 41), O = Ot.rotrSL(l, g, 14) ^ Ot.rotrSL(l, g, 18) ^ Ot.rotrBL(l, g, 41), U = l & w ^ ~l & x, se = g & v ^ ~g & I, Q = Ot.add5L(H, O, se, BE[L], Fs[L]), W = Ot.add5H(Q, j, D, U, NE[L], Ds[L]), b = Q | 0, E = Ot.rotrSH(r, s, 28) ^ Ot.rotrBH(r, s, 34) ^ Ot.rotrBH(r, s, 39), Y = Ot.rotrSL(r, s, 28) ^ Ot.rotrBL(r, s, 34) ^ Ot.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      j = x | 0, H = I | 0, x = w | 0, I = v | 0, w = l | 0, v = g | 0, { h: l, l: g } = Ot.add(d | 0, f | 0, W | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const re = Ot.add3L(b, Y, ne);
      r = Ot.add3H(re, W, E, R), s = re | 0;
    }
    ({ h: r, l: s } = Ot.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ot.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ot.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ot.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ot.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: v } = Ot.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: x, l: I } = Ot.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: j, l: H } = Ot.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, v, x, I, j, H);
  }
  roundClean() {
    Ds.fill(0), Fs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, _E = class extends sd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, ME = class extends sd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, PE = class extends sd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ca(() => new sd());
ca(() => new _E());
ca(() => new ME());
ca(() => new PE());
var Lu = { exports: {} };
Lu.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", u = "[object Date]", d = "[object Error]", f = "[object Function]", l = "[object GeneratorFunction]", g = "[object Map]", w = "[object Number]", v = "[object Object]", x = "[object Promise]", I = "[object RegExp]", j = "[object Set]", H = "[object String]", L = "[object Symbol]", D = "[object WeakMap]", O = "[object ArrayBuffer]", U = "[object DataView]", se = "[object Float32Array]", Q = "[object Float64Array]", W = "[object Int8Array]", b = "[object Int16Array]", E = "[object Int32Array]", Y = "[object Uint8Array]", R = "[object Uint8ClampedArray]", ne = "[object Uint16Array]", re = "[object Uint32Array]", Se = /[\\^$.*+?()[\]{}|]/g, Ce = /\w*$/, rt = /^\[object .+?Constructor\]$/, N = /^(?:0|[1-9]\d*)$/, M = {};
  M[o] = M[i] = M[O] = M[U] = M[a] = M[u] = M[se] = M[Q] = M[W] = M[b] = M[E] = M[g] = M[w] = M[v] = M[I] = M[j] = M[H] = M[L] = M[Y] = M[R] = M[ne] = M[re] = !0, M[d] = M[f] = M[D] = !1;
  var le = typeof Cr == "object" && Cr && Cr.Object === Object && Cr, _e = typeof self == "object" && self && self.Object === Object && self, Be = le || _e || Function("return this")(), Je = t && !t.nodeType && t, qt = Je && !0 && e && !e.nodeType && e, Qe = qt && qt.exports === Je;
  function ve(y, T) {
    return y.set(T[0], T[1]), y;
  }
  function Ne(y, T) {
    return y.add(T), y;
  }
  function he(y, T) {
    for (var z = -1, X = y ? y.length : 0; ++z < X && T(y[z], z, y) !== !1; )
      ;
    return y;
  }
  function de(y, T) {
    for (var z = -1, X = T.length, He = y.length; ++z < X; )
      y[He + z] = T[z];
    return y;
  }
  function A(y, T, z, X) {
    for (var He = -1, ye = y ? y.length : 0; ++He < ye; )
      z = T(z, y[He], He, y);
    return z;
  }
  function P(y, T) {
    for (var z = -1, X = Array(y); ++z < y; )
      X[z] = T(z);
    return X;
  }
  function V(y, T) {
    return y == null ? void 0 : y[T];
  }
  function ge(y) {
    var T = !1;
    if (y != null && typeof y.toString != "function")
      try {
        T = !!(y + "");
      } catch {
      }
    return T;
  }
  function we(y) {
    var T = -1, z = Array(y.size);
    return y.forEach(function(X, He) {
      z[++T] = [He, X];
    }), z;
  }
  function Xe(y, T) {
    return function(z) {
      return y(T(z));
    };
  }
  function at(y) {
    var T = -1, z = Array(y.size);
    return y.forEach(function(X) {
      z[++T] = X;
    }), z;
  }
  var qe = Array.prototype, $e = Function.prototype, Ke = Object.prototype, Fe = Be["__core-js_shared__"], It = function() {
    var y = /[^.]+$/.exec(Fe && Fe.keys && Fe.keys.IE_PROTO || "");
    return y ? "Symbol(src)_1." + y : "";
  }(), Mt = $e.toString, xt = Ke.hasOwnProperty, gt = Ke.toString, ft = RegExp(
    "^" + Mt.call(xt).replace(Se, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), rn = Qe ? Be.Buffer : void 0, nt = Be.Symbol, _ = Be.Uint8Array, oe = Xe(Object.getPrototypeOf, Object), Z = Object.create, k = Ke.propertyIsEnumerable, C = qe.splice, q = Object.getOwnPropertySymbols, te = rn ? rn.isBuffer : void 0, fe = Xe(Object.keys, Object), Ae = Fr(Be, "DataView"), ue = Fr(Be, "Map"), ke = Fr(Be, "Promise"), Pe = Fr(Be, "Set"), pe = Fr(Be, "WeakMap"), Le = Fr(Object, "create"), ot = pr(Ae), yt = pr(ue), $ = pr(ke), G = pr(Pe), ie = pr(pe), J = nt ? nt.prototype : void 0, ee = J ? J.valueOf : void 0;
  function Ee(y) {
    var T = -1, z = y ? y.length : 0;
    for (this.clear(); ++T < z; ) {
      var X = y[T];
      this.set(X[0], X[1]);
    }
  }
  function ce() {
    this.__data__ = Le ? Le(null) : {};
  }
  function be(y) {
    return this.has(y) && delete this.__data__[y];
  }
  function Ie(y) {
    var T = this.__data__;
    if (Le) {
      var z = T[y];
      return z === r ? void 0 : z;
    }
    return xt.call(T, y) ? T[y] : void 0;
  }
  function ht(y) {
    var T = this.__data__;
    return Le ? T[y] !== void 0 : xt.call(T, y);
  }
  function et(y, T) {
    var z = this.__data__;
    return z[y] = Le && T === void 0 ? r : T, this;
  }
  Ee.prototype.clear = ce, Ee.prototype.delete = be, Ee.prototype.get = Ie, Ee.prototype.has = ht, Ee.prototype.set = et;
  function mt(y) {
    var T = -1, z = y ? y.length : 0;
    for (this.clear(); ++T < z; ) {
      var X = y[T];
      this.set(X[0], X[1]);
    }
  }
  function Bt() {
    this.__data__ = [];
  }
  function Ct(y) {
    var T = this.__data__, z = qn(T, y);
    if (z < 0)
      return !1;
    var X = T.length - 1;
    return z == X ? T.pop() : C.call(T, z, 1), !0;
  }
  function dt(y) {
    var T = this.__data__, z = qn(T, y);
    return z < 0 ? void 0 : T[z][1];
  }
  function Kt(y) {
    return qn(this.__data__, y) > -1;
  }
  function Sn(y, T) {
    var z = this.__data__, X = qn(z, y);
    return X < 0 ? z.push([y, T]) : z[X][1] = T, this;
  }
  mt.prototype.clear = Bt, mt.prototype.delete = Ct, mt.prototype.get = dt, mt.prototype.has = Kt, mt.prototype.set = Sn;
  function hn(y) {
    var T = -1, z = y ? y.length : 0;
    for (this.clear(); ++T < z; ) {
      var X = y[T];
      this.set(X[0], X[1]);
    }
  }
  function Co() {
    this.__data__ = {
      hash: new Ee(),
      map: new (ue || mt)(),
      string: new Ee()
    };
  }
  function Dr(y) {
    return fo(this, y).delete(y);
  }
  function pa(y) {
    return fo(this, y).get(y);
  }
  function Nr(y) {
    return fo(this, y).has(y);
  }
  function ga(y, T) {
    return fo(this, y).set(y, T), this;
  }
  hn.prototype.clear = Co, hn.prototype.delete = Dr, hn.prototype.get = pa, hn.prototype.has = Nr, hn.prototype.set = ga;
  function To(y) {
    this.__data__ = new mt(y);
  }
  function Rt() {
    this.__data__ = new mt();
  }
  function xn(y) {
    return this.__data__.delete(y);
  }
  function ya(y) {
    return this.__data__.get(y);
  }
  function ma(y) {
    return this.__data__.has(y);
  }
  function No(y, T) {
    var z = this.__data__;
    if (z instanceof mt) {
      var X = z.__data__;
      if (!ue || X.length < n - 1)
        return X.push([y, T]), this;
      z = this.__data__ = new hn(X);
    }
    return z.set(y, T), this;
  }
  To.prototype.clear = Rt, To.prototype.delete = xn, To.prototype.get = ya, To.prototype.has = ma, To.prototype.set = No;
  function eo(y, T) {
    var z = go(y) || Ei(y) ? P(y.length, String) : [], X = z.length, He = !!X;
    for (var ye in y)
      xt.call(y, ye) && !(He && (ye == "length" || wc(ye, X))) && z.push(ye);
    return z;
  }
  function vn(y, T, z) {
    var X = y[T];
    (!(xt.call(y, T) && po(X, z)) || z === void 0 && !(T in y)) && (y[T] = z);
  }
  function qn(y, T) {
    for (var z = y.length; z--; )
      if (po(y[z][0], T))
        return z;
    return -1;
  }
  function Br(y, T) {
    return y && kt(T, rs(T), y);
  }
  function F(y, T, z, X, He, ye, We) {
    var Ze;
    if (X && (Ze = ye ? X(y, He, ye, We) : X(y)), Ze !== void 0)
      return Ze;
    if (!ks(y))
      return y;
    var wt = go(y);
    if (wt) {
      if (Ze = ts(y), !T)
        return ki(y, Ze);
    } else {
      var bt = hr(y), $n = bt == f || bt == l;
      if ($i(y))
        return _r(y, T);
      if (bt == v || bt == o || $n && !ye) {
        if (ge(y))
          return ye ? y : {};
        if (Ze = vs($n ? {} : y), !T)
          return to(y, Br(Ze, y));
      } else {
        if (!M[bt])
          return ye ? y : {};
        Ze = mc(y, bt, F, T);
      }
    }
    We || (We = new To());
    var Kn = We.get(y);
    if (Kn)
      return Kn;
    if (We.set(y, Ze), !wt)
      var mo = z ? xs(y) : rs(y);
    return he(mo || y, function(Ii, ar) {
      mo && (ar = Ii, Ii = y[ar]), vn(Ze, ar, F(Ii, T, z, X, ar, y, We));
    }), Ze;
  }
  function vt(y) {
    return ks(y) ? Z(y) : {};
  }
  function Vn(y, T, z) {
    var X = T(y);
    return go(y) ? X : de(X, z(y));
  }
  function xi(y) {
    return gt.call(y);
  }
  function wa(y) {
    if (!ks(y) || vr(y))
      return !1;
    var T = yo(y) || ge(y) ? ft : rt;
    return T.test(pr(y));
  }
  function bs(y) {
    if (!wn(y))
      return fe(y);
    var T = [];
    for (var z in Object(y))
      xt.call(y, z) && z != "constructor" && T.push(z);
    return T;
  }
  function _r(y, T) {
    if (T)
      return y.slice();
    var z = new y.constructor(y.length);
    return y.copy(z), z;
  }
  function Bo(y) {
    var T = new y.constructor(y.byteLength);
    return new _(T).set(new _(y)), T;
  }
  function Qo(y, T) {
    var z = T ? Bo(y.buffer) : y.buffer;
    return new y.constructor(z, y.byteOffset, y.byteLength);
  }
  function vi(y, T, z) {
    var X = T ? z(we(y), !0) : we(y);
    return A(X, ve, new y.constructor());
  }
  function Ss(y) {
    var T = new y.constructor(y.source, Ce.exec(y));
    return T.lastIndex = y.lastIndex, T;
  }
  function yc(y, T, z) {
    var X = T ? z(at(y), !0) : at(y);
    return A(X, Ne, new y.constructor());
  }
  function _o(y) {
    return ee ? Object(ee.call(y)) : {};
  }
  function es(y, T) {
    var z = T ? Bo(y.buffer) : y.buffer;
    return new y.constructor(z, y.byteOffset, y.length);
  }
  function ki(y, T) {
    var z = -1, X = y.length;
    for (T || (T = Array(X)); ++z < X; )
      T[z] = y[z];
    return T;
  }
  function kt(y, T, z, X) {
    z || (z = {});
    for (var He = -1, ye = T.length; ++He < ye; ) {
      var We = T[He], Ze = void 0;
      vn(z, We, Ze === void 0 ? y[We] : Ze);
    }
    return z;
  }
  function to(y, T) {
    return kt(y, ho(y), T);
  }
  function xs(y) {
    return Vn(y, rs, ho);
  }
  function fo(y, T) {
    var z = y.__data__;
    return ir(T) ? z[typeof T == "string" ? "string" : "hash"] : z.map;
  }
  function Fr(y, T) {
    var z = V(y, T);
    return wa(z) ? z : void 0;
  }
  var ho = q ? Xe(q, Object) : S, hr = xi;
  (Ae && hr(new Ae(new ArrayBuffer(1))) != U || ue && hr(new ue()) != g || ke && hr(ke.resolve()) != x || Pe && hr(new Pe()) != j || pe && hr(new pe()) != D) && (hr = function(y) {
    var T = gt.call(y), z = T == v ? y.constructor : void 0, X = z ? pr(z) : void 0;
    if (X)
      switch (X) {
        case ot:
          return U;
        case yt:
          return g;
        case $:
          return x;
        case G:
          return j;
        case ie:
          return D;
      }
    return T;
  });
  function ts(y) {
    var T = y.length, z = y.constructor(T);
    return T && typeof y[0] == "string" && xt.call(y, "index") && (z.index = y.index, z.input = y.input), z;
  }
  function vs(y) {
    return typeof y.constructor == "function" && !wn(y) ? vt(oe(y)) : {};
  }
  function mc(y, T, z, X) {
    var He = y.constructor;
    switch (T) {
      case O:
        return Bo(y);
      case a:
      case u:
        return new He(+y);
      case U:
        return Qo(y, X);
      case se:
      case Q:
      case W:
      case b:
      case E:
      case Y:
      case R:
      case ne:
      case re:
        return es(y, X);
      case g:
        return vi(y, X, z);
      case w:
      case H:
        return new He(y);
      case I:
        return Ss(y);
      case j:
        return yc(y, X, z);
      case L:
        return _o(y);
    }
  }
  function wc(y, T) {
    return T = T ?? s, !!T && (typeof y == "number" || N.test(y)) && y > -1 && y % 1 == 0 && y < T;
  }
  function ir(y) {
    var T = typeof y;
    return T == "string" || T == "number" || T == "symbol" || T == "boolean" ? y !== "__proto__" : y === null;
  }
  function vr(y) {
    return !!It && It in y;
  }
  function wn(y) {
    var T = y && y.constructor, z = typeof T == "function" && T.prototype || Ke;
    return y === z;
  }
  function pr(y) {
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
  function Ai(y) {
    return F(y, !0, !0);
  }
  function po(y, T) {
    return y === T || y !== y && T !== T;
  }
  function Ei(y) {
    return Bn(y) && xt.call(y, "callee") && (!k.call(y, "callee") || gt.call(y) == o);
  }
  var go = Array.isArray;
  function ns(y) {
    return y != null && ba(y.length) && !yo(y);
  }
  function Bn(y) {
    return Qn(y) && ns(y);
  }
  var $i = te || B;
  function yo(y) {
    var T = ks(y) ? gt.call(y) : "";
    return T == f || T == l;
  }
  function ba(y) {
    return typeof y == "number" && y > -1 && y % 1 == 0 && y <= s;
  }
  function ks(y) {
    var T = typeof y;
    return !!y && (T == "object" || T == "function");
  }
  function Qn(y) {
    return !!y && typeof y == "object";
  }
  function rs(y) {
    return ns(y) ? eo(y) : bs(y);
  }
  function S() {
    return [];
  }
  function B() {
    return !1;
  }
  e.exports = Ai;
})(Lu, Lu.exports);
var HE = Lu.exports;
const h1 = /* @__PURE__ */ Aw(HE);
var Wf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Wf || (Wf = {}));
function OE(e, t) {
  return { type: Wf.Address, version: e, hash160: t };
}
function UE(e) {
  return la.c32address(e.version, e.hash160);
}
const DE = (e) => lE(s1(e)), FE = (e) => ut(DE(e));
Dn.hmacSha256Sync = (e, ...t) => {
  const n = r1.create(s1, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function jE(e, t = "mainnet") {
  t = Qb(t), e = typeof e == "string" ? nn(e) : e;
  const n = tE(us.P2PKH, t), r = OE(n, FE(e));
  return UE(r);
}
function RE(e, t) {
  const n = dr.decodeToken(e), r = n.payload;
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
  const i = new dr.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function zE(e, t = null) {
  let n;
  t ? n = RE(e, t) : n = dr.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const Wg = "_blockstackDidCheckEchoReply", VE = "echoReply", XE = "authContinuation";
function GE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function qE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[Wg];
  if (typeof t == "boolean")
    return t;
  const n = GE(e.location.search), r = n[VE];
  if (r) {
    e[Wg] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[XE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Jf {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Mw();
    else
      throw new Mx("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new Ng(t.sessionOptions) : this.store = new Ng() : t ? this.store = new Tg(t.sessionOptions) : this.store = new Tg();
  }
  makeAuthRequestToken(t, n, r, s, o, i = Hx().getTime(), a = {}) {
    const u = this.appConfig;
    if (!u)
      throw new Uf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || u.redirectURI(), r = r || u.manifestURI(), s = s || u.scopes, o = o || u.appDomain, BA(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = NA();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Yh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (qE())
        return Ha.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      Ha.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = sv()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new gl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = dr.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await OA(t))
      throw new gl("Invalid authentication response.");
    let a = o.private_key, u = o.core_token;
    if (Ud(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await Lg(s, o.private_key);
          } catch {
            if (Ha.warn("Failed decryption of appPrivateKey, will try to use as given"), !Dn.isValidPrivateKey(o.private_key))
              throw new gl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (u != null)
          try {
            u = await Lg(s, u);
          } catch {
            Ha.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new gl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Kx, f;
    Ud(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Ud(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const l = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Wb(o.iss),
      appPrivateKey: a,
      coreSessionToken: u,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, g = o.profile_url;
    if (!l.profile && g) {
      const w = await n(g);
      if (!w.ok)
        l.profile = Object.assign({}, Nx);
      else {
        const v = await w.text(), x = JSON.parse(v);
        l.profile = zE(x[0].token);
      }
    } else
      l.profile = o.profile;
    return r.userData = l, this.store.setSessionData(r), l;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new Uf("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Kk(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Yk(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
Jf.prototype.makeAuthRequest = Jf.prototype.makeAuthRequestToken;
const KE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], YE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = KE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!id(r.id));
  return t.concat(n);
}, id = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), p1 = "STX_PROVIDER", gs = () => typeof window > "u" ? null : window.localStorage.getItem(p1), WE = (e) => {
  typeof window < "u" && window.localStorage.setItem(p1, e);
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
function e3(...e) {
  const { fetchLib: t, middlewares: n } = QE(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (a = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var ec;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(ec || (ec = {}));
var Ji;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ji || (Ji = {}));
var Jg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Jg || (Jg = {}));
const t3 = "https://api.mainnet.hiro.so", n3 = "https://api.testnet.hiro.so", r3 = "http://localhost:3999", o3 = ["mainnet", "testnet", "devnet", "mocknet"];
class Zi {
  constructor(t) {
    this.version = Ji.Mainnet, this.chainId = ec.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ji.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? e3();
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
Zi.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Zf();
    case "testnet":
      return new Qf();
    case "devnet":
      return new s3();
    case "mocknet":
      return new g1();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${o3.join(", ")}`);
  }
};
Zi.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Zi.fromName(e);
class Zf extends Zi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? t3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ji.Mainnet, this.chainId = ec.Mainnet;
  }
}
class Qf extends Zi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? n3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ji.Testnet, this.chainId = ec.Testnet;
  }
}
class g1 extends Zi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? r3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ji.Testnet, this.chainId = ec.Testnet;
  }
}
const s3 = g1;
var Qi;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Qi || (Qi = {}));
var Cu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Cu || (Cu = {}));
Qi.Mainnet;
var ea;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(ea || (ea = {}));
var ta;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ta || (ta = {}));
ea.Mainnet;
const i3 = {
  chainId: Qi.Mainnet,
  transactionVersion: ea.Mainnet,
  peerNetworkId: Cu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: ta.MainnetSingleSig,
    multiSig: ta.MainnetMultiSig
  },
  client: { baseUrl: Nw }
}, eh = {
  chainId: Qi.Testnet,
  transactionVersion: ea.Testnet,
  peerNetworkId: Cu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: ta.TestnetSingleSig,
    multiSig: ta.TestnetMultiSig
  },
  client: { baseUrl: Bw }
}, uu = {
  ...eh,
  addressVersion: { ...eh.addressVersion },
  magicBytes: "id",
  client: { baseUrl: _w }
}, a3 = {
  ...uu,
  addressVersion: { ...uu.addressVersion },
  client: { ...uu.client }
};
function c3(e) {
  switch (e) {
    case "mainnet":
      return i3;
    case "testnet":
      return eh;
    case "devnet":
      return uu;
    case "mocknet":
      return a3;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function l3(e) {
  return typeof e == "string" ? c3(e) : e;
}
function u3(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Zg = /* @__PURE__ */ new Map();
function y1(e, t) {
  const n = Zg.get(e);
  if (n !== void 0)
    return n(t);
  const r = u3(e);
  return Zg.set(e, r), y1(e, t);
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
    return tv(this.readBytes(4), 0);
  }
  readUInt8() {
    return Qx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Jx(this.readBytes(2), 0);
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
    if (y1(t, r))
      return r;
    throw n(r);
  }
};
const d3 = 128, f3 = 128, m1 = 16, zi = 32, th = 80, ad = 65, h3 = 32, p3 = 64, Tu = 34, g3 = 1 + 16 * 1024 * 1024, y3 = 165, m3 = 16, w3 = 16, b3 = 20, S3 = w3 + 2 + b3, x3 = S3 + 4, v3 = g3 + (y3 + m3 * x3);
var cn;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(cn || (cn = {}));
var nh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(nh || (nh = {}));
var Xr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Xr || (Xr = {}));
const Xd = ["onChainOnly", "offChainOnly", "any"];
Xd[0] + "", Xr.OnChainOnly, Xd[1] + "", Xr.OffChainOnly, Xd[2] + "", Xr.Any, Xr.OnChainOnly + "", Xr.OnChainOnly, Xr.OffChainOnly + "", Xr.OffChainOnly, Xr.Any + "", Xr.Any;
var Nu;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Nu || (Nu = {}));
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
var Hc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Hc || (Hc = {}));
var rh;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(rh || (rh = {}));
var oh;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(oh || (oh = {}));
var Lr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Lr || (Lr = {}));
var Qg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Qg || (Qg = {}));
var sh;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(sh || (sh = {}));
var Ao;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Ao || (Ao = {}));
var ey;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(ey || (ey = {}));
let cd = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Oa = class extends cd {
  constructor(t) {
    super(t);
  }
}, Er = class extends cd {
  constructor(t) {
    super(t);
  }
}, Bu = class extends cd {
  constructor(t) {
    super(t);
  }
}, Oi = class extends cd {
  constructor(t) {
    super(t);
  }
};
function ih(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function k3(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function w1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function A3(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  ih(e.outputLen), ih(e.blockLen);
}
function E3(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $3(e, t) {
  w1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ui = {
  number: ih,
  bool: k3,
  bytes: w1,
  hash: A3,
  exists: E3,
  output: $3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Gd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Uo = (e, t) => e << 32 - t | e >>> t, I3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!I3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function L3(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function pp(e) {
  if (typeof e == "string" && (e = L3(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let b1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ua(e) {
  const t = (r) => e().update(pp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let S1 = class extends b1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ui.hash(t);
    const r = pp(n);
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
    return Ui.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ui.exists(this), Ui.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const x1 = (e, t, n) => new S1(e, t).update(n).digest();
x1.create = (e, t) => new S1(e, t);
function C3(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let gp = class extends b1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Gd(this.buffer);
  }
  update(t) {
    Ui.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = pp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Gd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ui.exists(this), Ui.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    C3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Gd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const T3 = (e, t, n) => e & t ^ ~e & n, N3 = (e, t, n) => e & t ^ e & n ^ t & n, B3 = new Uint32Array([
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
let v1 = class extends gp {
  constructor() {
    super(64, 32, 8, !1), this.A = js[0] | 0, this.B = js[1] | 0, this.C = js[2] | 0, this.D = js[3] | 0, this.E = js[4] | 0, this.F = js[5] | 0, this.G = js[6] | 0, this.H = js[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Rs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Rs[l - 15], w = Rs[l - 2], v = Uo(g, 7) ^ Uo(g, 18) ^ g >>> 3, x = Uo(w, 17) ^ Uo(w, 19) ^ w >>> 10;
      Rs[l] = x + Rs[l - 7] + v + Rs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Uo(a, 6) ^ Uo(a, 11) ^ Uo(a, 25), w = f + g + T3(a, u, d) + B3[l] + Rs[l] | 0, x = (Uo(r, 2) ^ Uo(r, 13) ^ Uo(r, 22)) + N3(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Rs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, _3 = class extends v1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const yp = ua(() => new v1());
ua(() => new _3());
const M3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), k1 = Uint8Array.from({ length: 16 }, (e, t) => t), P3 = k1.map((e) => (9 * e + 5) % 16);
let mp = [k1], wp = [P3];
for (let e = 0; e < 4; e++)
  for (let t of [mp, wp])
    t.push(t[e].map((n) => M3[n]));
const A1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), H3 = mp.map((e, t) => e.map((n) => A1[t][n])), O3 = wp.map((e, t) => e.map((n) => A1[t][n])), U3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), D3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Cl = (e, t) => e << t | e >>> 32 - t;
function ty(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Tl = new Uint32Array(16);
let F3 = class extends gp {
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
      Tl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, x = U3[w], I = D3[w], j = mp[w], H = wp[w], L = H3[w], D = O3[w];
      for (let O = 0; O < 16; O++) {
        const U = Cl(r + ty(w, o, a, d) + Tl[j[O]] + x, L[O]) + l | 0;
        r = l, l = d, d = Cl(a, 10) | 0, a = o, o = U;
      }
      for (let O = 0; O < 16; O++) {
        const U = Cl(s + ty(v, i, u, f) + Tl[H[O]] + I, D[O]) + g | 0;
        s = g, g = f, f = Cl(u, 10) | 0, u = i, i = U;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const j3 = ua(() => new F3()), Nl = BigInt(2 ** 32 - 1), ah = BigInt(32);
function E1(e, t = !1) {
  return t ? { h: Number(e & Nl), l: Number(e >> ah & Nl) } : { h: Number(e >> ah & Nl) | 0, l: Number(e & Nl) | 0 };
}
function R3(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = E1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z3 = (e, t) => BigInt(e >>> 0) << ah | BigInt(t >>> 0), V3 = (e, t, n) => e >>> n, X3 = (e, t, n) => e << 32 - n | t >>> n, G3 = (e, t, n) => e >>> n | t << 32 - n, q3 = (e, t, n) => e << 32 - n | t >>> n, K3 = (e, t, n) => e << 64 - n | t >>> n - 32, Y3 = (e, t, n) => e >>> n - 32 | t << 64 - n, W3 = (e, t) => t, J3 = (e, t) => e, Z3 = (e, t, n) => e << n | t >>> 32 - n, Q3 = (e, t, n) => t << n | e >>> 32 - n, e4 = (e, t, n) => t << n - 32 | e >>> 64 - n, t4 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function n4(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const r4 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), o4 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, s4 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), i4 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, a4 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), c4 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ut = {
  fromBig: E1,
  split: R3,
  toBig: z3,
  shrSH: V3,
  shrSL: X3,
  rotrSH: G3,
  rotrSL: q3,
  rotrBH: K3,
  rotrBL: Y3,
  rotr32H: W3,
  rotr32L: J3,
  rotlSH: Z3,
  rotlSL: Q3,
  rotlBH: e4,
  rotlBL: t4,
  add: n4,
  add3L: r4,
  add3H: o4,
  add4L: s4,
  add4H: i4,
  add5H: c4,
  add5L: a4
}, [l4, u4] = Ut.split([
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
let ld = class extends gp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: v, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let L = 0; L < 16; L++, n += 4)
      zs[L] = t.getUint32(n), Vs[L] = t.getUint32(n += 4);
    for (let L = 16; L < 80; L++) {
      const D = zs[L - 15] | 0, O = Vs[L - 15] | 0, U = Ut.rotrSH(D, O, 1) ^ Ut.rotrSH(D, O, 8) ^ Ut.shrSH(D, O, 7), se = Ut.rotrSL(D, O, 1) ^ Ut.rotrSL(D, O, 8) ^ Ut.shrSL(D, O, 7), Q = zs[L - 2] | 0, W = Vs[L - 2] | 0, b = Ut.rotrSH(Q, W, 19) ^ Ut.rotrBH(Q, W, 61) ^ Ut.shrSH(Q, W, 6), E = Ut.rotrSL(Q, W, 19) ^ Ut.rotrBL(Q, W, 61) ^ Ut.shrSL(Q, W, 6), Y = Ut.add4L(se, E, Vs[L - 7], Vs[L - 16]), R = Ut.add4H(Y, U, b, zs[L - 7], zs[L - 16]);
      zs[L] = R | 0, Vs[L] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: v, Gh: x, Gl: I, Hh: j, Hl: H } = this;
    for (let L = 0; L < 80; L++) {
      const D = Ut.rotrSH(l, g, 14) ^ Ut.rotrSH(l, g, 18) ^ Ut.rotrBH(l, g, 41), O = Ut.rotrSL(l, g, 14) ^ Ut.rotrSL(l, g, 18) ^ Ut.rotrBL(l, g, 41), U = l & w ^ ~l & x, se = g & v ^ ~g & I, Q = Ut.add5L(H, O, se, u4[L], Vs[L]), W = Ut.add5H(Q, j, D, U, l4[L], zs[L]), b = Q | 0, E = Ut.rotrSH(r, s, 28) ^ Ut.rotrBH(r, s, 34) ^ Ut.rotrBH(r, s, 39), Y = Ut.rotrSL(r, s, 28) ^ Ut.rotrBL(r, s, 34) ^ Ut.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      j = x | 0, H = I | 0, x = w | 0, I = v | 0, w = l | 0, v = g | 0, { h: l, l: g } = Ut.add(d | 0, f | 0, W | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const re = Ut.add3L(b, Y, ne);
      r = Ut.add3H(re, W, E, R), s = re | 0;
    }
    ({ h: r, l: s } = Ut.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ut.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ut.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ut.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ut.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: v } = Ut.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: x, l: I } = Ut.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: j, l: H } = Ut.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, v, x, I, j, H);
  }
  roundClean() {
    zs.fill(0), Vs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, d4 = class extends ld {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, f4 = class extends ld {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, h4 = class extends ld {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ua(() => new ld());
ua(() => new d4());
const p4 = ua(() => new f4());
ua(() => new h4());
var Zt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Zt || (Zt = {}));
var Zn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Zn || (Zn = {}));
function bp(e) {
  return Zn[e];
}
const g4 = () => ({ type: Zt.BoolTrue }), y4 = () => ({ type: Zt.BoolFalse }), m4 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Zt.Buffer, value: ut(e) };
}, ny = BigInt("0xffffffffffffffffffffffffffffffff"), w4 = BigInt(0), ry = BigInt("0x7fffffffffffffffffffffffffffffff"), oy = BigInt("-170141183460469231731687303715884105728"), b4 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = Ff(nn(e))), Ur(e, Uint8Array) && (e = Ff(e));
  const t = Sr(e);
  if (t > ry)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ry}`);
  if (t < oy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${oy}`);
  return { type: Zt.Int, value: t };
}, S4 = (e) => {
  const t = Sr(e);
  if (t < w4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > ny)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${ny}`);
  return { type: Zt.UInt, value: t };
};
function x4(e) {
  return { type: Zt.List, value: e };
}
function $1() {
  return { type: Zt.OptionalNone };
}
function I1(e) {
  return { type: Zt.OptionalSome, value: e };
}
var Ye;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ye || (Ye = {}));
function v4() {
  return {
    type: Ye.Address,
    version: ta.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function sy(e) {
  if (e && H1(e, Tu))
    throw new Error(`Memo exceeds maximum length of ${Tu} bytes`);
  return { type: Ye.MemoString, content: e };
}
function Sp(e, t) {
  return {
    type: Ye.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function ch(e) {
  if (nn(e).byteLength != ad)
    throw Error("Invalid signature");
  return {
    type: Ye.MessageSignature,
    data: e
  };
}
function k4(e, t, n) {
  return typeof e == "string" && (e = D4(e)), typeof n == "string" && (n = sy(n)), {
    type: Ye.Payload,
    payloadType: cn.TokenTransfer,
    recipient: e,
    amount: Sr(t),
    memo: n ?? sy("")
  };
}
function A4(e, t, n, r) {
  return typeof t == "string" && (t = Lo(t)), typeof n == "string" && (n = Lo(n)), {
    type: Ye.Payload,
    payloadType: cn.ContractCall,
    contractAddress: typeof e == "string" ? Si(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function E4(e) {
  return Lo(e, 4, 1e5);
}
function iy(e, t, n) {
  return typeof e == "string" && (e = Lo(e)), typeof t == "string" && (t = E4(t)), typeof n == "number" ? {
    type: Ye.Payload,
    payloadType: cn.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ye.Payload,
    payloadType: cn.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function $4() {
  return { type: Ye.Payload, payloadType: cn.PoisonMicroblock };
}
function ay(e, t) {
  if (e.byteLength != zi)
    throw Error(`Coinbase buffer size must be ${zi} bytes`);
  return t != null ? {
    type: Ye.Payload,
    payloadType: cn.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ye.Payload,
    payloadType: cn.Coinbase,
    coinbaseBytes: e
  };
}
function I4(e, t, n) {
  if (e.byteLength != zi)
    throw Error(`Coinbase buffer size must be ${zi} bytes`);
  if (n.byteLength != th)
    throw Error(`VRF proof buffer size must be ${th} bytes`);
  return {
    type: Ye.Payload,
    payloadType: cn.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Zt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function L4(e, t, n, r, s, o, i) {
  return {
    type: Ye.Payload,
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
function Lo(e, t, n) {
  const r = t || 1, s = n || d3;
  if (H1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ye.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function C4(e, t, n) {
  return {
    type: Ye.Asset,
    address: Si(e),
    contractName: Lo(t),
    assetName: Lo(n)
  };
}
function Si(e) {
  const t = la.c32addressDecode(e);
  return {
    type: Ye.Address,
    version: t[0],
    hash160: t[1]
  };
}
function T4(e, t) {
  const n = Si(e), r = Lo(t);
  return {
    type: Ye.Principal,
    prefix: Lr.Contract,
    address: n,
    contractName: r
  };
}
function N4(e) {
  const t = Si(e);
  return {
    type: Ye.Principal,
    prefix: Lr.Standard,
    address: t
  };
}
function Ua(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ye.TransactionAuthField,
    contents: t
  };
}
function cs(e) {
  switch (e.type) {
    case Ye.Address:
      return sl(e);
    case Ye.Principal:
      return L1(e);
    case Ye.LengthPrefixedString:
      return nc(e);
    case Ye.MemoString:
      return _4(e);
    case Ye.Asset:
      return T1(e);
    case Ye.PostCondition:
      return B1(e);
    case Ye.PublicKey:
      return dh(e);
    case Ye.LengthPrefixedList:
      return xp(e);
    case Ye.Payload:
      return _1(e);
    case Ye.TransactionAuthField:
      return U4(e);
    case Ye.MessageSignature:
      return vp(e);
  }
}
function sl(e) {
  const t = [];
  return t.push(nn(el(e.version, 1))), t.push(nn(e.hash160)), Rn(t);
}
function tc(e) {
  const t = Ur(e, mn) ? e : new mn(e), n = Yu(ut(t.readBytes(1))), r = ut(t.readBytes(20));
  return { type: Ye.Address, version: n, hash160: r };
}
function L1(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === Lr.Standard || e.prefix === Lr.Contract) && t.push(sl(e.address)), e.prefix === Lr.Contract && t.push(nc(e.contractName)), Rn(t);
}
function B4(e) {
  const t = Ur(e, mn) ? e : new mn(e), n = t.readUInt8Enum(Lr, (o) => {
    throw new Er(`Unexpected Principal payload type: ${o}`);
  });
  if (n === Lr.Origin)
    return { type: Ye.Principal, prefix: n };
  const r = tc(t);
  if (n === Lr.Standard)
    return { type: Ye.Principal, prefix: n, address: r };
  const s = ao(t);
  return {
    type: Ye.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function nc(e) {
  const t = [], n = ia(e.content), r = n.byteLength;
  return t.push(nn(el(r, e.lengthPrefixBytes))), t.push(n), Rn(t);
}
function ao(e, t, n) {
  t = t || 1;
  const r = Ur(e, mn) ? e : new mn(e), s = Yu(ut(r.readBytes(t))), o = tl(r.readBytes(s));
  return Lo(o, t, n ?? 128);
}
function _4(e) {
  const t = [], n = ia(e.content), r = a$(ut(n), Tu * 2);
  return t.push(nn(r)), Rn(t);
}
function C1(e) {
  const t = Ur(e, mn) ? e : new mn(e);
  let n = tl(t.readBytes(Tu));
  return n = n.replace(/\u0000*$/, ""), { type: Ye.MemoString, content: n };
}
function T1(e) {
  const t = [];
  return t.push(sl(e.address)), t.push(nc(e.contractName)), t.push(nc(e.assetName)), Rn(t);
}
function lh(e) {
  const t = Ur(e, mn) ? e : new mn(e);
  return {
    type: Ye.Asset,
    address: tc(t),
    contractName: ao(t),
    assetName: ao(t)
  };
}
function xp(e) {
  const t = e.values, n = [];
  n.push(nn(el(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(cs(r));
  return Rn(n);
}
function N1(e, t, n) {
  const r = Ur(e, mn) ? e : new mn(e), s = Yu(ut(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Ye.Address:
        o.push(tc(r));
        break;
      case Ye.LengthPrefixedString:
        o.push(ao(r));
        break;
      case Ye.MemoString:
        o.push(C1(r));
        break;
      case Ye.Asset:
        o.push(lh(r));
        break;
      case Ye.PostCondition:
        o.push(P4(r));
        break;
      case Ye.PublicKey:
        o.push(fh(r));
        break;
      case Ye.TransactionAuthField:
        o.push(O4(r));
        break;
    }
  return Sp(o, n);
}
function M4(e) {
  return ut(B1(e));
}
function B1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(L1(e.principal)), (e.conditionType === kn.Fungible || e.conditionType === kn.NonFungible) && t.push(T1(e.asset)), e.conditionType === kn.NonFungible && t.push(Xo(e.assetName)), t.push(e.conditionCode), e.conditionType === kn.STX || e.conditionType === kn.Fungible || e.conditionType === kn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Oa("The post-condition amount may not be larger than 8 bytes");
    t.push(gi(e.amount, 8));
  }
  return Rn(t);
}
function P4(e) {
  const t = Ur(e, mn) ? e : new mn(e), n = t.readUInt8Enum(kn, (a) => {
    throw new Er(`Could not read ${a} as PostConditionType`);
  }), r = B4(t);
  let s, o, i;
  switch (n) {
    case kn.STX:
      return s = t.readUInt8Enum(Hc, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ut(t.readBytes(8))}`), {
        type: Ye.PostCondition,
        conditionType: kn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case kn.Fungible:
      return o = lh(t), s = t.readUInt8Enum(Hc, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ut(t.readBytes(8))}`), {
        type: Ye.PostCondition,
        conditionType: kn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case kn.NonFungible:
      o = lh(t);
      const a = zo(t);
      return s = t.readUInt8Enum(rh, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), {
        type: Ye.PostCondition,
        conditionType: kn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case kn.Staking:
      return s = t.readUInt8Enum(Hc, (u) => {
        throw new Er(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ut(t.readBytes(8))}`), {
        type: Ye.PostCondition,
        conditionType: kn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case kn.PoX: {
      const u = t.readUInt8Enum(oh, (d) => {
        throw new Er(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ye.PostCondition,
        conditionType: kn.PoX,
        principal: r,
        conditionCode: u
      };
    }
  }
}
function _1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case cn.TokenTransfer:
      t.push(Xo(e.recipient)), t.push(gi(e.amount, 8)), t.push(cs(e.memo));
      break;
    case cn.ContractCall:
      t.push(cs(e.contractAddress)), t.push(cs(e.contractName)), t.push(cs(e.functionName));
      const n = new Uint8Array(4);
      Gi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Xo(r));
      });
      break;
    case cn.SmartContract:
      t.push(cs(e.contractName)), t.push(cs(e.codeBody));
      break;
    case cn.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(cs(e.contractName)), t.push(cs(e.codeBody));
      break;
    case cn.PoisonMicroblock:
      break;
    case cn.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case cn.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Xo(e.recipient));
      break;
    case cn.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Xo(e.recipient ? I1(e.recipient) : $1())), t.push(e.vrfProof);
      break;
    case cn.TenureChange:
      t.push(nn(e.tenureHash)), t.push(nn(e.previousTenureHash)), t.push(nn(e.burnViewHash)), t.push(nn(e.previousTenureEnd)), t.push(Gi(new Uint8Array(4), e.previousTenureBlocks)), t.push(ev(new Uint8Array(1), e.cause)), t.push(nn(e.publicKeyHash));
      break;
  }
  return Rn(t);
}
function H4(e) {
  const t = Ur(e, mn) ? e : new mn(e);
  switch (t.readUInt8Enum(cn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case cn.TokenTransfer:
      const r = zo(t), s = Sr(t.readBytes(8)), o = C1(t);
      return k4(r, s, o);
    case cn.ContractCall:
      const i = tc(t), a = ao(t), u = ao(t), d = [], f = t.readUInt32BE();
      for (let D = 0; D < f; D++) {
        const O = zo(t);
        d.push(O);
      }
      return A4(i, a, u, d);
    case cn.SmartContract:
      const l = ao(t), g = ao(t, 4, 1e5);
      return iy(l, g);
    case cn.VersionedSmartContract: {
      const D = t.readUInt8Enum(nh, (se) => {
        throw new Error(`Cannot recognize ClarityVersion: ${se}`);
      }), O = ao(t), U = ao(t, 4, v3);
      return iy(O, U, D);
    }
    case cn.PoisonMicroblock:
      return $4();
    case cn.Coinbase: {
      const D = t.readBytes(zi);
      return ay(D);
    }
    case cn.CoinbaseToAltRecipient: {
      const D = t.readBytes(zi), O = zo(t);
      return ay(D, O);
    }
    case cn.NakamotoCoinbase: {
      const D = t.readBytes(zi), O = zo(t), U = t.readBytes(th);
      return I4(D, O, U);
    }
    case cn.TenureChange:
      const w = ut(t.readBytes(20)), v = ut(t.readBytes(20)), x = ut(t.readBytes(20)), I = ut(t.readBytes(32)), j = t.readUInt32BE(), H = t.readUInt8Enum(sh, (D) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${D}`);
      }), L = ut(t.readBytes(20));
      return L4(w, v, x, I, j, H, L);
  }
}
function uh(e) {
  const t = Ur(e, mn) ? e : new mn(e);
  return ch(ut(t.readBytes(ad)));
}
function O4(e) {
  const t = Ur(e, mn) ? e : new mn(e), n = t.readUInt8Enum(Ao, (r) => {
    throw new Er(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case Ao.PublicKeyCompressed:
      return Ua(Nn.Compressed, fh(t));
    case Ao.PublicKeyUncompressed:
      return Ua(Nn.Uncompressed, dc(w$(fh(t).data)));
    case Ao.SignatureCompressed:
      return Ua(Nn.Compressed, uh(t));
    case Ao.SignatureUncompressed:
      return Ua(Nn.Uncompressed, uh(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function vp(e) {
  return nn(e.data);
}
function U4(e) {
  const t = [];
  switch (e.contents.type) {
    case Ye.PublicKey:
      t.push(e.pubKeyEncoding === Nn.Compressed ? Ao.PublicKeyCompressed : Ao.PublicKeyUncompressed), t.push(nn(m$(e.contents.data)));
      break;
    case Ye.MessageSignature:
      t.push(e.pubKeyEncoding === Nn.Compressed ? Ao.SignatureCompressed : Ao.SignatureUncompressed), t.push(vp(e.contents));
      break;
  }
  return Rn(t);
}
function dh(e) {
  return e.data.slice();
}
function fh(e) {
  const t = Ur(e, mn) ? e : new mn(e), n = t.readUInt8(), r = n === 4 ? p3 : h3;
  return dc(Rn([n, t.readBytes(r)]));
}
function kp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === pn.P2PKH || t === pn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === pn.P2WPKH || t === pn.P2WSH || t === pn.P2WSHNonSequential) && !r.map((s) => s.data).every(fc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case pn.P2PKH:
      return Bl(e, c$(r[0].data));
    case pn.P2WPKH:
      return Bl(e, l$(r[0].data));
    case pn.P2SH:
    case pn.P2SHNonSequential:
      return Bl(e, u$(n, r.map(dh)));
    case pn.P2WSH:
    case pn.P2WSHNonSequential:
      return Bl(e, d$(n, r.map(dh)));
  }
}
function Bl(e, t) {
  return { type: Ye.Address, version: e, hash160: t };
}
function Ap(e) {
  return la.c32address(e.version, e.hash160);
}
function cy(e) {
  const [t, n, r] = e.split(/\.|::/);
  return C4(t, n, r);
}
function Ac(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return T4(t, n);
  } else
    return N4(e);
}
function D4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return R4(t, n);
  } else
    return F4(e);
}
function F4(e) {
  const t = Si(e);
  return { type: Zt.PrincipalStandard, value: Ap(t) };
}
function j4(e) {
  return { type: Zt.PrincipalStandard, value: Ap(e) };
}
function R4(e, t) {
  const n = Si(e), r = Lo(t);
  return M1(n, r);
}
function M1(e, t) {
  if (ia(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Zt.PrincipalContract,
    value: `${Ap(e)}.${t.content}`
  };
}
function z4(e) {
  return { type: Zt.ResponseErr, value: e };
}
function V4(e) {
  return { type: Zt.ResponseOk, value: e };
}
const X4 = (e) => ({ type: Zt.StringASCII, value: e }), G4 = (e) => ({ type: Zt.StringUTF8, value: e });
function q4(e) {
  for (const t in e)
    if (!f$(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Zt.Tuple, value: e };
}
function zo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new mn(nn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new mn(e) : t = e;
  switch (t.readUInt8Enum(Zn, (r) => {
    throw new Er(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Zn.int:
      return b4(Ff(t.readBytes(16)));
    case Zn.uint:
      return S4(t.readBytes(16));
    case Zn.buffer:
      const r = t.readUInt32BE();
      return m4(t.readBytes(r));
    case Zn.true:
      return g4();
    case Zn.false:
      return y4();
    case Zn.address:
      const s = tc(t);
      return j4(s);
    case Zn.contract:
      const o = tc(t), i = ao(t);
      return M1(o, i);
    case Zn.ok:
      return V4(zo(t));
    case Zn.err:
      return z4(zo(t));
    case Zn.none:
      return $1();
    case Zn.some:
      return I1(zo(t));
    case Zn.list:
      const a = t.readUInt32BE(), u = [];
      for (let x = 0; x < a; x++)
        u.push(zo(t));
      return x4(u);
    case Zn.tuple:
      const d = t.readUInt32BE(), f = {};
      for (let x = 0; x < d; x++) {
        const I = ao(t).content;
        if (I === void 0)
          throw new Er('"content" is undefined');
        f[I] = zo(t);
      }
      return q4(f);
    case Zn.ascii:
      const l = t.readUInt32BE(), g = Gx(t.readBytes(l));
      return X4(g);
    case Zn.utf8:
      const w = t.readUInt32BE(), v = tl(t.readBytes(w));
      return G4(v);
    default:
      throw new Er("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Wo(e, t) {
  return Rn([bp(e), t]);
}
function K4(e) {
  return new Uint8Array([bp(e.type)]);
}
function Y4(e) {
  return e.type === Zt.OptionalNone ? new Uint8Array([bp(e.type)]) : Wo(e.type, Xo(e.value));
}
function W4(e) {
  const t = new Uint8Array(4);
  return Gi(t, Math.ceil(e.value.length / 2), 0), Wo(e.type, Ko(t, nn(e.value)));
}
function J4(e) {
  const t = Wh(jx(BigInt(e.value), BigInt(f3)), m1);
  return Wo(e.type, t);
}
function Z4(e) {
  const t = Wh(BigInt(e.value), m1);
  return Wo(e.type, t);
}
function Q4(e) {
  return Wo(e.type, sl(Si(e.value)));
}
function e$(e) {
  const [t, n] = h$(e.value);
  return Wo(e.type, Ko(sl(Si(t)), nc(Lo(n))));
}
function t$(e) {
  return Wo(e.type, Xo(e.value));
}
function n$(e) {
  const t = [], n = new Uint8Array(4);
  Gi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = Xo(r);
    t.push(s);
  }
  return Wo(e.type, Rn(t));
}
function r$(e) {
  const t = [], n = new Uint8Array(4);
  Gi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = Lo(s);
    t.push(nc(o));
    const i = Xo(e.value[s]);
    t.push(i);
  }
  return Wo(e.type, Rn(t));
}
function P1(e, t) {
  const n = [], r = t == "ascii" ? Xx(e.value) : ia(e.value), s = new Uint8Array(4);
  return Gi(s, r.length, 0), n.push(s), n.push(r), Wo(e.type, Rn(n));
}
function o$(e) {
  return P1(e, "ascii");
}
function s$(e) {
  return P1(e, "utf8");
}
function hh(e) {
  return ut(Xo(e));
}
function Xo(e) {
  switch (e.type) {
    case Zt.BoolTrue:
    case Zt.BoolFalse:
      return K4(e);
    case Zt.OptionalNone:
    case Zt.OptionalSome:
      return Y4(e);
    case Zt.Buffer:
      return W4(e);
    case Zt.UInt:
      return Z4(e);
    case Zt.Int:
      return J4(e);
    case Zt.PrincipalStandard:
      return Q4(e);
    case Zt.PrincipalContract:
      return e$(e);
    case Zt.ResponseOk:
    case Zt.ResponseErr:
      return t$(e);
    case Zt.List:
      return n$(e);
    case Zt.Tuple:
      return r$(e);
    case Zt.StringASCII:
      return o$(e);
    case Zt.StringUTF8:
      return s$(e);
    default:
      throw new Oa("Unable to serialize. Invalid Clarity Value.");
  }
}
const i$ = (e) => e.length % 2 ? `0${e}` : e, a$ = (e, t) => e.padEnd(t, "0"), H1 = (e, t) => e ? ia(e).length > t : !1;
function ph(e) {
  return h1(e);
}
const Vc = (e) => j3(yp(e)), Ep = (e) => ut(p4(e)), c$ = (e) => ut(Vc(e)), l$ = (e) => {
  const t = Vc(e), n = Ko(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Vc(n);
  return ut(r);
}, u$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = Vc(r);
  return ut(s);
}, d$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = yp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Rn(o), a = Vc(i);
  return ut(a);
};
function f$(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function h$(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = x1.create(yp, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function dc(e) {
  return e = typeof e == "string" ? nn(e) : e, {
    type: Ye.PublicKey,
    data: e
  };
}
function p$(e, t, n = Nn.Compressed) {
  const r = Wx(t), s = new Jr(ug(r.r), ug(r.s)), o = Vt.fromSignature(e, s, r.recoveryId), i = n === Nn.Compressed;
  return o.toHex(i);
}
function g$(e) {
  return typeof e == "string" ? e : ut(e);
}
const $p = g$;
function O1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === Yx;
}
function fc(e) {
  return !$p(e).startsWith("04");
}
function y$(e) {
  e = Jh(e);
  const t = O1(e);
  return ut(nl(e.slice(0, 32), t));
}
function m$(e) {
  return Vt.fromHex($p(e)).toHex(!0);
}
function w$(e) {
  return Vt.fromHex($p(e)).toHex(!1);
}
function b$(e, t) {
  e = Jh(e);
  const [n, r] = Ju(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return el(r, 1) + Jr.fromHex(n).toCompactHex();
}
function Ip() {
  return {
    type: Ye.MessageSignature,
    data: ut(new Uint8Array(ad))
  };
}
function U1(e, t, n, r) {
  const s = kp(0, e, 1, [dc(t)]).hash160, o = fc(t) ? Nn.Compressed : Nn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: Sr(n),
    fee: Sr(r),
    keyEncoding: o,
    signature: Ip()
  };
}
function Xc(e) {
  return "signature" in e;
}
function ly(e) {
  return e === pn.P2SH || e === pn.P2WSH;
}
function S$(e) {
  return e === pn.P2SHNonSequential || e === pn.P2WSHNonSequential;
}
function uy(e) {
  const t = ph(e);
  return t.nonce = 0, t.fee = 0, Xc(t) ? t.signature = Ip() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function x$(e) {
  const t = [
    e.hashMode,
    nn(e.signer),
    gi(e.nonce, 8),
    gi(e.fee, 8),
    e.keyEncoding,
    vp(e.signature)
  ];
  return Rn(t);
}
function v$(e) {
  const t = [
    e.hashMode,
    nn(e.signer),
    gi(e.nonce, 8),
    gi(e.fee, 8)
  ], n = Sp(e.fields);
  t.push(xp(n));
  const r = new Uint8Array(2);
  return Zx(r, e.signaturesRequired, 0), t.push(r), Rn(t);
}
function k$(e, t) {
  const n = ut(t.readBytes(20)), r = BigInt(`0x${ut(t.readBytes(8))}`), s = BigInt(`0x${ut(t.readBytes(8))}`), o = t.readUInt8Enum(Nn, (a) => {
    throw new Er(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === pn.P2WPKH && o != Nn.Compressed)
    throw new Er("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = uh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function A$(e, t) {
  const n = ut(t.readBytes(20)), r = BigInt("0x" + ut(t.readBytes(8))), s = BigInt("0x" + ut(t.readBytes(8))), o = N1(t, Ye.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ye.PublicKey:
        fc(d.contents.data) || (i = !0);
        break;
      case Ye.MessageSignature:
        if (d.pubKeyEncoding === Nn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Oi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === pn.P2WSH || e === pn.P2WSHNonSequential))
    throw new Oi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function qd(e) {
  return Xc(e) ? x$(e) : v$(e);
}
function Kd(e) {
  const t = e.readUInt8Enum(pn, (n) => {
    throw new Er(`Could not parse ${n} as AddressHashMode`);
  });
  return t === pn.P2PKH || t === pn.P2WPKH ? k$(t, e) : A$(t, e);
}
function D1(e, t, n, r) {
  const o = e + ut(new Uint8Array([t])) + ut(gi(n, 8)) + ut(gi(r, 8));
  if (nn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Ep(nn(o));
}
function F1(e, t, n) {
  const r = 33 + ad, s = fc(t.data) ? Nn.Compressed : Nn.Uncompressed, o = e + i$(s.toString(16)) + n, i = nn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Ep(i);
}
function E$(e, t, n, r, s) {
  const o = D1(e, t, n, r), i = b$(s, o), a = dc(y$(s)), u = F1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function j1(e, t, n, r, s, o) {
  const i = D1(e, t, n, r), a = dc(p$(i, o, s)), u = F1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function $$() {
  const e = U1(pn.P2PKH, "", 0, 0);
  return e.signer = v4().hash160, e.keyEncoding = Nn.Compressed, e.signature = Ip(), e;
}
function dy(e, t, n) {
  return Xc(e) ? I$(e, t, n) : L$(e, t, n);
}
function I$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = j1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = kp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Oi(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function L$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case Ye.PublicKey:
        fc(u.contents.data) || (o = !0), r.push(u.contents);
        break;
      case Ye.MessageSignature:
        u.pubKeyEncoding === Nn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = j1(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents.data);
        if (ly(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Oi("Too many signatures");
        break;
    }
  if (ly(e.hashMode) && i !== e.signaturesRequired || S$(e.hashMode) && i < e.signaturesRequired)
    throw new Oi("Incorrect number of signatures");
  if (o && (e.hashMode === pn.P2WSH || e.hashMode === pn.P2WSHNonSequential))
    throw new Oi("Uncompressed keys are not allowed in this hash mode");
  const a = kp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Oi(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function R1(e) {
  return {
    authType: On.Standard,
    spendingCondition: e
  };
}
function z1(e, t) {
  return {
    authType: On.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || U1(pn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function fy(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case On.Standard:
        return R1(uy(e.spendingCondition));
      case On.Sponsored:
        return z1(uy(e.spendingCondition), $$());
      default:
        throw new Bu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function C$(e, t) {
  switch (e.authType) {
    case On.Standard:
      return dy(e.spendingCondition, t, On.Standard);
    case On.Sponsored:
      return dy(e.spendingCondition, t, On.Standard);
    default:
      throw new Bu("Invalid origin auth type");
  }
}
function T$(e, t) {
  switch (e.authType) {
    case On.Standard:
      const n = {
        ...e.spendingCondition,
        fee: Sr(t)
      };
      return { ...e, spendingCondition: n };
    case On.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: Sr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function N$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: Sr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function B$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: Sr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function _$(e, t) {
  const n = {
    ...t,
    nonce: Sr(t.nonce),
    fee: Sr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function M$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case On.Standard:
      t.push(qd(e.spendingCondition));
      break;
    case On.Sponsored:
      t.push(qd(e.spendingCondition)), t.push(qd(e.sponsorSpendingCondition));
      break;
  }
  return Rn(t);
}
function P$(e) {
  const t = e.readUInt8Enum(On, (r) => {
    throw new Er(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case On.Standard:
      return n = Kd(e), R1(n);
    case On.Sponsored:
      n = Kd(e);
      const r = Kd(e);
      return z1(n, r);
  }
}
class H$ {
  constructor({ auth: t, payload: n, postConditions: r = Sp([]), postConditionMode: s = Nu.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = l3(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: Sr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Xr.Any;
  }
  signBegin() {
    const t = ph(this);
    return t.auth = fy(t.auth), t.txid();
  }
  verifyBegin() {
    const t = ph(this);
    return t.auth = fy(t.auth), t.txid();
  }
  verifyOrigin() {
    return C$(this.auth, this.verifyBegin());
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
    const n = typeof t == "object" && "type" in t ? t : dc(t), r = this.auth.spendingCondition;
    if (r && !Xc(r)) {
      const s = fc(n.data);
      r.fields.push(Ua(s ? Nn.Compressed : Nn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = E$(n, r, t.fee, t.nonce, s);
    if (Xc(t))
      t.signature = ch(o);
    else {
      const a = O1(s);
      t.fields.push(Ua(a ? Nn.Compressed : Nn.Uncompressed, ch(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return Ep(t);
  }
  setSponsor(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Bu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = _$(this.auth, t);
  }
  setFee(t) {
    this.auth = T$(this.auth, t);
  }
  setNonce(t) {
    this.auth = N$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Bu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = B$(this.auth, t);
  }
  serialize() {
    return ut(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Oa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Oa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Oa('"auth" is undefined');
    if (this.payload === void 0)
      throw new Oa('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Gi(n, this.chainId, 0), t.push(n), t.push(M$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(xp(this.postConditions)), t.push(_1(this.payload)), Rn(t);
  }
}
function O$(e) {
  const t = Ur(e, mn) ? e : new mn(e), n = t.readUInt8Enum(ea, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = P$(t), o = t.readUInt8Enum(Xr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = t.readUInt8Enum(Nu, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = N1(t, Ye.PostCondition), u = H4(t), d = new H$({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: u,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const hy = BigInt("18446744073709551615");
function Yd(e) {
  const t = Sr(e);
  if (t < 0n || t > hy)
    throw new RangeError(`Post-condition amount must be between 0 and ${hy} (u64 max), received: ${t}`);
  return t;
}
var gh;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(gh || (gh = {}));
var yh;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(yh || (yh = {}));
function U$(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Ye.PostCondition,
        conditionType: kn.STX,
        principal: e.address === "origin" ? { type: Ye.Principal, prefix: Lr.Origin } : Ac(e.address),
        conditionCode: _l(e.condition),
        amount: Yd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Ye.PostCondition,
        conditionType: kn.Fungible,
        principal: e.address === "origin" ? { type: Ye.Principal, prefix: Lr.Origin } : Ac(e.address),
        conditionCode: _l(e.condition),
        amount: Yd(e.amount),
        asset: cy(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Ye.PostCondition,
        conditionType: kn.NonFungible,
        principal: e.address === "origin" ? { type: Ye.Principal, prefix: Lr.Origin } : Ac(e.address),
        conditionCode: _l(e.condition),
        asset: cy(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Ye.PostCondition,
        conditionType: kn.Staking,
        principal: e.address === "origin" ? { type: Ye.Principal, prefix: Lr.Origin } : Ac(e.address),
        conditionCode: _l(e.condition),
        amount: Yd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Ye.PostCondition,
        conditionType: kn.PoX,
        principal: e.address === "origin" ? { type: Ye.Principal, prefix: Lr.Origin } : Ac(e.address),
        conditionCode: D$(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function _l(e) {
  return gh[e];
}
function D$(e) {
  return yh[e];
}
function V1(e) {
  const t = U$(e);
  return M4(t);
}
function F$(e, t, n) {
  return Cp(X1(e), n);
}
function X1(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Gc(r);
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
    return BigInt(`0x${z$(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Lp(e, t = 8) {
  return (typeof e == "bigint" ? e : X1(e)).toString(16).padStart(t * 2, "0");
}
function Cp(e, t = 16) {
  const n = Lp(e, t);
  return Gc(n);
}
function j$(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const R$ = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function z$(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += R$[n];
  return t;
}
function Gc(e) {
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
function Tp(e) {
  return new TextEncoder().encode(e);
}
function V$(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function X$(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function py(e) {
  if (e.some(X$))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Np(...e) {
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
  return Np(...e.map((t) => typeof t == "number" ? py([t]) : t instanceof Array ? py(t) : t));
}
function ud(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var mh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(mh || (mh = {}));
mh.Mainnet;
const G$ = 128, q$ = 128, G1 = 16;
var wh;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(wh || (wh = {}));
var gy;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(gy || (gy = {}));
var yy;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(yy || (yy = {}));
var xo;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(xo || (xo = {}));
const Wd = ["onChainOnly", "offChainOnly", "any"];
Wd[0] + "", xo.OnChainOnly, Wd[1] + "", xo.OffChainOnly, Wd[2] + "", xo.Any, xo.OnChainOnly + "", xo.OnChainOnly, xo.OffChainOnly + "", xo.OffChainOnly, xo.Any + "", xo.Any;
var bh;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(bh || (bh = {}));
bh.Mainnet;
var my;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(my || (my = {}));
var _i;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(_i || (_i = {}));
var wy;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(wy || (wy = {}));
var by;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(by || (by = {}));
var Sy;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Sy || (Sy = {}));
var xy;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(xy || (xy = {}));
var vy;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(vy || (vy = {}));
var ky;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(ky || (ky = {}));
var Sh;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Sh || (Sh = {}));
var Ay;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ay || (Ay = {}));
var Ey;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Ey || (Ey = {}));
function xh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function K$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function q1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Y$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  xh(e.outputLen), xh(e.blockLen);
}
function W$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function J$(e, t) {
  q1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Jd = {
  number: xh,
  bool: K$,
  bytes: q1,
  hash: Y$,
  exists: W$,
  output: J$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Zd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Do = (e, t) => e << 32 - t | e >>> t, Z$ = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Z$)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Q$(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function K1(e) {
  if (typeof e == "string" && (e = Q$(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let e5 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function da(e) {
  const t = (r) => e().update(K1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function t5(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let Bp = class extends e5 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Zd(this.buffer);
  }
  update(t) {
    Jd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = K1(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Zd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Jd.exists(this), Jd.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    t5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Zd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const n5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Y1 = Uint8Array.from({ length: 16 }, (e, t) => t), r5 = Y1.map((e) => (9 * e + 5) % 16);
let _p = [Y1], Mp = [r5];
for (let e = 0; e < 4; e++)
  for (let t of [_p, Mp])
    t.push(t[e].map((n) => n5[n]));
const W1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), o5 = _p.map((e, t) => e.map((n) => W1[t][n])), s5 = Mp.map((e, t) => e.map((n) => W1[t][n])), i5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), a5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ml = (e, t) => e << t | e >>> 32 - t;
function $y(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Pl = new Uint32Array(16);
let c5 = class extends Bp {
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
      Pl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, x = i5[w], I = a5[w], j = _p[w], H = Mp[w], L = o5[w], D = s5[w];
      for (let O = 0; O < 16; O++) {
        const U = Ml(r + $y(w, o, a, d) + Pl[j[O]] + x, L[O]) + l | 0;
        r = l, l = d, d = Ml(a, 10) | 0, a = o, o = U;
      }
      for (let O = 0; O < 16; O++) {
        const U = Ml(s + $y(v, i, u, f) + Pl[H[O]] + I, D[O]) + g | 0;
        s = g, g = f, f = Ml(u, 10) | 0, u = i, i = U;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Pl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
da(() => new c5());
const l5 = (e, t, n) => e & t ^ ~e & n, u5 = (e, t, n) => e & t ^ e & n ^ t & n, d5 = new Uint32Array([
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
let J1 = class extends Bp {
  constructor() {
    super(64, 32, 8, !1), this.A = Xs[0] | 0, this.B = Xs[1] | 0, this.C = Xs[2] | 0, this.D = Xs[3] | 0, this.E = Xs[4] | 0, this.F = Xs[5] | 0, this.G = Xs[6] | 0, this.H = Xs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Gs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Gs[l - 15], w = Gs[l - 2], v = Do(g, 7) ^ Do(g, 18) ^ g >>> 3, x = Do(w, 17) ^ Do(w, 19) ^ w >>> 10;
      Gs[l] = x + Gs[l - 7] + v + Gs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Do(a, 6) ^ Do(a, 11) ^ Do(a, 25), w = f + g + l5(a, u, d) + d5[l] + Gs[l] | 0, x = (Do(r, 2) ^ Do(r, 13) ^ Do(r, 22)) + u5(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Gs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, f5 = class extends J1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
da(() => new J1());
da(() => new f5());
const Hl = BigInt(2 ** 32 - 1), vh = BigInt(32);
function Z1(e, t = !1) {
  return t ? { h: Number(e & Hl), l: Number(e >> vh & Hl) } : { h: Number(e >> vh & Hl) | 0, l: Number(e & Hl) | 0 };
}
function h5(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Z1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const p5 = (e, t) => BigInt(e >>> 0) << vh | BigInt(t >>> 0), g5 = (e, t, n) => e >>> n, y5 = (e, t, n) => e << 32 - n | t >>> n, m5 = (e, t, n) => e >>> n | t << 32 - n, w5 = (e, t, n) => e << 32 - n | t >>> n, b5 = (e, t, n) => e << 64 - n | t >>> n - 32, S5 = (e, t, n) => e >>> n - 32 | t << 64 - n, x5 = (e, t) => t, v5 = (e, t) => e, k5 = (e, t, n) => e << n | t >>> 32 - n, A5 = (e, t, n) => t << n | e >>> 32 - n, E5 = (e, t, n) => t << n - 32 | e >>> 64 - n, $5 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function I5(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const L5 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), C5 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, T5 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), N5 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, B5 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), _5 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Dt = {
  fromBig: Z1,
  split: h5,
  toBig: p5,
  shrSH: g5,
  shrSL: y5,
  rotrSH: m5,
  rotrSL: w5,
  rotrBH: b5,
  rotrBL: S5,
  rotr32H: x5,
  rotr32L: v5,
  rotlSH: k5,
  rotlSL: A5,
  rotlBH: E5,
  rotlBL: $5,
  add: I5,
  add3L: L5,
  add3H: C5,
  add4L: T5,
  add4H: N5,
  add5H: _5,
  add5L: B5
}, [M5, P5] = Dt.split([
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
].map((e) => BigInt(e))), qs = new Uint32Array(80), Ks = new Uint32Array(80);
let dd = class extends Bp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: v, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let L = 0; L < 16; L++, n += 4)
      qs[L] = t.getUint32(n), Ks[L] = t.getUint32(n += 4);
    for (let L = 16; L < 80; L++) {
      const D = qs[L - 15] | 0, O = Ks[L - 15] | 0, U = Dt.rotrSH(D, O, 1) ^ Dt.rotrSH(D, O, 8) ^ Dt.shrSH(D, O, 7), se = Dt.rotrSL(D, O, 1) ^ Dt.rotrSL(D, O, 8) ^ Dt.shrSL(D, O, 7), Q = qs[L - 2] | 0, W = Ks[L - 2] | 0, b = Dt.rotrSH(Q, W, 19) ^ Dt.rotrBH(Q, W, 61) ^ Dt.shrSH(Q, W, 6), E = Dt.rotrSL(Q, W, 19) ^ Dt.rotrBL(Q, W, 61) ^ Dt.shrSL(Q, W, 6), Y = Dt.add4L(se, E, Ks[L - 7], Ks[L - 16]), R = Dt.add4H(Y, U, b, qs[L - 7], qs[L - 16]);
      qs[L] = R | 0, Ks[L] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: v, Gh: x, Gl: I, Hh: j, Hl: H } = this;
    for (let L = 0; L < 80; L++) {
      const D = Dt.rotrSH(l, g, 14) ^ Dt.rotrSH(l, g, 18) ^ Dt.rotrBH(l, g, 41), O = Dt.rotrSL(l, g, 14) ^ Dt.rotrSL(l, g, 18) ^ Dt.rotrBL(l, g, 41), U = l & w ^ ~l & x, se = g & v ^ ~g & I, Q = Dt.add5L(H, O, se, P5[L], Ks[L]), W = Dt.add5H(Q, j, D, U, M5[L], qs[L]), b = Q | 0, E = Dt.rotrSH(r, s, 28) ^ Dt.rotrBH(r, s, 34) ^ Dt.rotrBH(r, s, 39), Y = Dt.rotrSL(r, s, 28) ^ Dt.rotrBL(r, s, 34) ^ Dt.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      j = x | 0, H = I | 0, x = w | 0, I = v | 0, w = l | 0, v = g | 0, { h: l, l: g } = Dt.add(d | 0, f | 0, W | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const re = Dt.add3L(b, Y, ne);
      r = Dt.add3H(re, W, E, R), s = re | 0;
    }
    ({ h: r, l: s } = Dt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Dt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Dt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Dt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Dt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: v } = Dt.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: x, l: I } = Dt.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: j, l: H } = Dt.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, v, x, I, j, H);
  }
  roundClean() {
    qs.fill(0), Ks.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, H5 = class extends dd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, O5 = class extends dd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, U5 = class extends dd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
da(() => new dd());
da(() => new H5());
da(() => new O5());
da(() => new U5());
function D5(e, t, n) {
  const s = G$;
  if (t8(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: wh.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var or;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(or || (or = {}));
let F5 = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Q1 = class extends F5 {
  constructor(t) {
    super(t);
  }
};
function fd(e) {
  const t = [];
  return t.push(Gc(Lp(e.version, 1))), t.push(Gc(e.hash160)), ws(t);
}
function j5(e) {
  const t = [];
  return t.push(e.prefix), t.push(fd(e.address)), e.prefix === Sh.Contract && t.push(qc(e.contractName)), ws(t);
}
function qc(e) {
  const t = [], n = Tp(e.content), r = n.byteLength;
  return t.push(Gc(Lp(r, e.lengthPrefixBytes))), t.push(n), ws(t);
}
function R5(e) {
  const t = [];
  return t.push(fd(e.address)), t.push(qc(e.contractName)), t.push(qc(e.assetName)), ws(t);
}
function eS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(j5(e.principal)), (e.conditionType === _i.Fungible || e.conditionType === _i.NonFungible) && t.push(R5(e.assetInfo)), e.conditionType === _i.NonFungible && t.push(yi(e.assetName)), t.push(e.conditionCode), e.conditionType === _i.STX || e.conditionType === _i.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Q1("The post-condition amount may not be larger than 8 bytes");
    t.push(F$(e.amount, !1, 8));
  }
  return ws(t);
}
function Jo(e, t) {
  return ws([e, t]);
}
function z5(e) {
  return new Uint8Array([e.type]);
}
function V5(e) {
  return e.type === or.OptionalNone ? new Uint8Array([e.type]) : Jo(e.type, yi(e.value));
}
function X5(e) {
  const t = new Uint8Array(4);
  return ud(t, e.buffer.length, 0), Jo(e.type, Np(t, e.buffer));
}
function G5(e) {
  const t = Cp(j$(e.value, BigInt(q$)), G1);
  return Jo(e.type, t);
}
function q5(e) {
  const t = Cp(e.value, G1);
  return Jo(e.type, t);
}
function K5(e) {
  return Jo(e.type, fd(e.address));
}
function Y5(e) {
  return Jo(e.type, Np(fd(e.address), qc(e.contractName)));
}
function W5(e) {
  return Jo(e.type, yi(e.value));
}
function J5(e) {
  const t = [], n = new Uint8Array(4);
  ud(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = yi(r);
    t.push(s);
  }
  return Jo(e.type, ws(t));
}
function Z5(e) {
  const t = [], n = new Uint8Array(4);
  ud(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = D5(s);
    t.push(qc(o));
    const i = yi(e.data[s]);
    t.push(i);
  }
  return Jo(e.type, ws(t));
}
function tS(e, t) {
  const n = [], r = t == "ascii" ? V$(e.data) : Tp(e.data), s = new Uint8Array(4);
  return ud(s, r.length, 0), n.push(s), n.push(r), Jo(e.type, ws(n));
}
function Q5(e) {
  return tS(e, "ascii");
}
function e8(e) {
  return tS(e, "utf8");
}
function yi(e) {
  switch (e.type) {
    case or.BoolTrue:
    case or.BoolFalse:
      return z5(e);
    case or.OptionalNone:
    case or.OptionalSome:
      return V5(e);
    case or.Buffer:
      return X5(e);
    case or.UInt:
      return q5(e);
    case or.Int:
      return G5(e);
    case or.PrincipalStandard:
      return K5(e);
    case or.PrincipalContract:
      return Y5(e);
    case or.ResponseOk:
    case or.ResponseErr:
      return W5(e);
    case or.List:
      return J5(e);
    case or.Tuple:
      return Z5(e);
    case or.StringASCII:
      return Q5(e);
    case or.StringUTF8:
      return e8(e);
    default:
      throw new Q1("Unable to serialize. Invalid Clarity Value.");
  }
}
const t8 = (e, t) => e ? Tp(e).length > t : !1, n8 = "connect-ui";
let du, nS, Gr = !1, kh = !1;
const ys = (e, t = "") => () => {
}, r8 = (e, t) => () => {
}, o8 = "{visibility:hidden}.hydrated{visibility:inherit}", Iy = {}, s8 = "http://www.w3.org/2000/svg", i8 = "http://www.w3.org/1999/xhtml", a8 = (e) => e != null, Pp = (e) => (e = typeof e, e === "object" || e === "function");
function rS(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const _t = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Pp(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Ah(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const u = Ah(e, null);
  return u.$attrs$ = t, i.length > 0 && (u.$children$ = i), u;
}, Ah = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, c8 = {}, l8 = (e) => e && e.$tag$ === c8, u8 = (e, t) => e != null && !Pp(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, d8 = (e) => hc(e).$hostElement$, f8 = (e, t, n) => {
  const r = br.ce(t, n);
  return e.dispatchEvent(r), r;
}, Ly = /* @__PURE__ */ new WeakMap(), h8 = (e, t, n) => {
  let r = _u.get(e);
  _8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, _u.set(e, r);
}, p8 = (e, t, n, r) => {
  var s;
  let o = oS(t);
  const i = _u.get(o);
  if (e = e.nodeType === 11 ? e : Go, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = Ly.get(e), u;
      if (a || Ly.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          u = Go.createElement("style"), u.innerHTML = i;
          const d = (s = br.$nonce$) !== null && s !== void 0 ? s : rS(Go);
          d != null && u.setAttribute("nonce", d), e.insertBefore(u, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, g8 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = ys("attachStyles", t.$tagName$), o = p8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, oS = (e, t) => "sc-" + e.$tagName$, Cy = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = Ny(e, t), a = t.toLowerCase();
    if (t === "class") {
      const u = e.classList, d = Ty(n), f = Ty(r);
      u.remove(...d.filter((l) => l && !f.includes(l))), u.add(...f.filter((l) => l && !d.includes(l)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : Ny(hd, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && br.rel(e, t, n, !1), r && br.ael(e, t, r, !1);
    else {
      const u = Pp(r);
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
}, y8 = /\s/, Ty = (e) => e ? e.split(y8) : [], sS = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || Iy, i = t.$attrs$ || Iy;
  for (r in o)
    r in i || Cy(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    Cy(s, r, o[r], i[r], n, t.$flags$);
}, Hp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = Go.createTextNode(s.$text$);
  else {
    if (Gr || (Gr = s.$tag$ === "svg"), i = s.$elm$ = Go.createElementNS(Gr ? s8 : i8, s.$tag$), Gr && s.$tag$ === "foreignObject" && (Gr = !1), sS(null, s, Gr), a8(du) && i["s-si"] !== du && i.classList.add(i["s-si"] = du), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Hp(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Gr = !1 : i.tagName === "foreignObject" && (Gr = !0);
  }
  return i;
}, iS = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === nS && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Hp(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, aS = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, m8 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], u = t[i], d = r.length - 1, f = r[0], l = r[d], g;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : u == null ? u = t[--i] : f == null ? f = r[++o] : l == null ? l = r[--d] : Ol(a, f) ? (Nc(a, f), a = t[++s], f = r[++o]) : Ol(u, l) ? (Nc(u, l), u = t[--i], l = r[--d]) : Ol(a, l) ? (Nc(a, l), e.insertBefore(a.$elm$, u.$elm$.nextSibling), a = t[++s], l = r[--d]) : Ol(u, f) ? (Nc(u, f), e.insertBefore(u.$elm$, a.$elm$), u = t[--i], f = r[++o]) : (g = Hp(t && t[o], n, o), f = r[++o], g && a.$elm$.parentNode.insertBefore(g, a.$elm$));
  s > i ? iS(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && aS(t, s, i);
}, Ol = (e, t) => e.$tag$ === t.$tag$, Nc = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Gr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Gr, sS(e, t, Gr), r !== null && s !== null ? m8(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), iS(n, null, t, s, 0, s.length - 1)) : r !== null && aS(r, 0, r.length - 1), Gr && o === "svg" && (Gr = !1)) : e.$text$ !== i && (n.data = i);
}, w8 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || Ah(null, null), s = l8(t) ? t : _t(null, null, t);
  nS = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, du = n["s-sc"], Nc(r, s);
}, cS = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, Op = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return cS(e, e.$ancestorComponent$), P8(() => b8(e, t));
}, b8 = (e, t) => {
  const n = ys("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), k8(s, () => S8(e, r, t));
}, S8 = async (e, t, n) => {
  const r = e.$hostElement$, s = ys("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && g8(e);
  const i = ys("render", e.$cmpMeta$.$tagName$);
  x8(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], u = () => v8(e);
    a.length === 0 ? u() : (Promise.all(a).then(u), e.$flags$ |= 4, a.length = 0);
  }
}, x8 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, w8(e, t);
  } catch (r) {
    Kc(r, e.$hostElement$);
  }
  return null;
}, v8 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = ys("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, uS(n), r(), e.$onReadyResolve$(n), s || lS()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Dp(() => Op(e, !1)), e.$flags$ &= -517;
}, lS = (e) => {
  uS(Go.documentElement), Dp(() => f8(hd, "appload", { detail: { namespace: n8 } }));
}, k8 = (e, t) => e && e.then ? e.then(t) : t(), uS = (e) => e.classList.add("hydrated"), A8 = (e, t) => hc(e).$instanceValues$.get(t), E8 = (e, t, n, r) => {
  const s = hc(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = u8(n, r.$members$[t][0]);
  const u = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !u;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && Op(s, !1));
}, dS = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return A8(this, o);
        },
        set(a) {
          E8(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, u) {
        br.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            u = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == u)
            return;
          this[d] = u === null && typeof this[d] == "boolean" ? !1 : u;
        });
      }, e.observedAttributes = r.filter(
        ([i, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, a]) => {
        const u = a[1] || i;
        return o.set(u, i), u;
      });
    }
  }
  return e;
}, $8 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = B8(n), s.then) {
        const u = r8();
        s = await s, u();
      }
      s.isProxied || (dS(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = ys("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (u) {
        Kc(u);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const u = oS(n);
      if (!_u.has(u)) {
        const d = ys("registerStyles", n.$tagName$);
        h8(u, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => Op(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, I8 = (e) => {
  if (!(br.$flags$ & 1)) {
    const t = hc(e), n = t.$cmpMeta$, r = ys("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            cS(t, t.$ancestorComponent$ = s);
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
}, L8 = (e) => {
  br.$flags$ & 1 || hc(e);
}, C8 = (e, t = {}) => {
  var n;
  const r = ys(), s = [], o = t.exclude || [], i = hd.customElements, a = Go.head, u = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ Go.createElement("style"), f = [];
  let l, g = !0;
  Object.assign(br, t), br.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Go.baseURI).href, e.map((w) => {
    w[1].map((v) => {
      const x = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      x.$members$ = v[2];
      const I = x.$tagName$, j = class extends HTMLElement {
        // StencilLazyHost
        constructor(H) {
          super(H), H = this, N8(H, x), x.$flags$ & 1 && H.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), g ? f.push(this) : br.jmp(() => I8(this));
        }
        disconnectedCallback() {
          br.jmp(() => L8(this));
        }
        componentOnReady() {
          return hc(this).$onReadyPromise$;
        }
      };
      x.$lazyBundleId$ = w[0], !o.includes(I) && !i.get(I) && (s.push(I), i.define(I, dS(
        j,
        x,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + o8, d.setAttribute("data-styles", "");
    const w = (n = br.$nonce$) !== null && n !== void 0 ? n : rS(Go);
    w != null && d.setAttribute("nonce", w), a.insertBefore(d, u ? u.nextSibling : a.firstChild);
  }
  g = !1, f.length ? f.map((w) => w.connectedCallback()) : br.jmp(() => l = setTimeout(lS, 30)), r();
}, Up = /* @__PURE__ */ new WeakMap(), hc = (e) => Up.get(e), T8 = (e, t) => Up.set(t.$lazyInstance$ = e, t), N8 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Up.set(e, n);
}, Ny = (e, t) => t in e, Kc = (e, t) => (0, console.error)(e, t), Qd = /* @__PURE__ */ new Map(), B8 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = Qd.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (Qd.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => sM).then(i, Kc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Qd.set(s, i), i[r]), Kc);
}, _u = /* @__PURE__ */ new Map(), hd = typeof window < "u" ? window : {}, Go = hd.document || { head: {} }, br = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, fS = (e) => Promise.resolve(e), _8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), By = [], hS = [], M8 = (e, t) => (n) => {
  e.push(n), kh || (kh = !0, br.$flags$ & 4 ? Dp(Eh) : br.raf(Eh));
}, _y = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Kc(n);
    }
  e.length = 0;
}, Eh = () => {
  _y(By), _y(hS), (kh = By.length > 0) && br.raf(Eh);
}, Dp = (e) => fS().then(e), P8 = /* @__PURE__ */ M8(hS), H8 = () => fS(), O8 = (e, t) => typeof window > "u" ? Promise.resolve() : H8().then(() => C8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var U8 = Object.defineProperty, D8 = Object.defineProperties, F8 = Object.getOwnPropertyDescriptors, Mu = Object.getOwnPropertySymbols, pS = Object.prototype.hasOwnProperty, gS = Object.prototype.propertyIsEnumerable, My = (e, t, n) => t in e ? U8(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Tr = (e, t) => {
  for (var n in t || (t = {})) pS.call(t, n) && My(e, n, t[n]);
  if (Mu) for (var n of Mu(t)) gS.call(t, n) && My(e, n, t[n]);
  return e;
}, Qr = (e, t) => D8(e, F8(t)), Fp = (e, t) => {
  var n = {};
  for (var r in e) pS.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Mu) for (var r of Mu(e)) t.indexOf(r) < 0 && gS.call(e, r) && (n[r] = e[r]);
  return n;
};
function jp() {
  return id(gs()) || window.StacksProvider || window.BlockstackProvider;
}
function pd(e) {
  return e ? typeof e == "string" ? Zi.fromName(e) : "version" in e ? e : "url" in e ? new Zf({ url: e.url }) : e.transactionVersion === ea.Mainnet ? new Zf({ url: e.client.baseUrl }) : new Qf({ url: e.client.baseUrl }) : new Qf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var j8 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(j8 || {}), R8 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(R8 || {}), Rp = (e) => {
  let t = e;
  if (!t) {
    let n = new Mw(["store_write"], document.location.href);
    t = new Jf({ appConfig: n });
  }
  return t;
};
function zp(e) {
  try {
    return Rp(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Vp = (e) => {
  let t = Rp(e).loadUserData().appPrivateKey, n = dr.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function z8(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Qi.Mainnet]: "mainnet", [Qi.Testnet]: "testnet" }, a = pd(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function V8(e) {
  let t = pd(e.network), n = Rp(e.userSession), r = Qr(Tr({}, e), { network: t, userSession: n });
  return Tr({ stxAddress: z8(r) }, r);
}
async function yS(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(V1) : n = n.map((r) => ut(eS(r)))), new dr.TokenSigner("ES256k", t).signAsync(Qr(Tr({}, e), { postConditions: n }));
}
function mS(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(V1) : t = t.map((n) => ut(eS(n)))), dr.createUnsecuredToken(Qr(Tr({}, e), { postConditions: t }));
}
var X8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, u = nn(a.replace(/^0x/, "")), d = O$(u);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, Qr(Tr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, Qr(Tr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, G8 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Fp(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((u) => typeof u == "string" ? u : typeof u.type == "string" ? hh(u) : ut(yi(u)));
  if (zp(s)) {
    let { privateKey: u, publicKey: d } = Vp(s), f = Qr(Tr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (f.appDetails = r), yS(f, u);
  }
  let a = Qr(Tr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (a.appDetails = r), mS(a);
}, q8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Fp(t, ["amount", "appDetails", "userSession"]);
  if (zp(s)) {
    let { privateKey: a, publicKey: u } = Vp(s), d = Qr(Tr({}, o), { amount: n.toString(10), publicKey: u, txType: "token_transfer" });
    return r && (d.appDetails = r), yS(d, a);
  }
  let i = Qr(Tr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), mS(i);
};
async function wS(e, t, n) {
  let r = await t(Qr(Tr(Tr({}, V8(e)), e), { network: pd(e.network) }));
  return X8({ token: r, options: e }, n);
}
function K8(e, t = jp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return wS(e, G8, t);
}
function Y8(e, t = jp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return wS(e, q8, t);
}
function bS(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? Qr(Tr({}, e), { message: hh(t), domain: hh(n) }) : Qr(Tr({}, e), { message: ut(yi(t)), domain: ut(yi(n)) });
}
async function W8(e, t) {
  return new dr.TokenSigner("ES256k", t).signAsync(bS(e));
}
async function J8(e) {
  let t = e, { userSession: n } = t, r = Fp(t, ["userSession"]);
  if (zp(n)) {
    let { privateKey: s, publicKey: o } = Vp(n), i = Qr(Tr({}, r), { publicKey: o });
    return W8(i, s);
  }
  return dr.createUnsecuredToken(bS(e));
}
var Z8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(Z8 || {}), SS = "asigna-stx", Py = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === SS && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(e6(e, t), "*");
}), Q8 = { authenticationRequest: async (e) => Py(e, "authenticationRequest"), transactionRequest: async (e) => Py(e, "transactionRequest") }, e6 = (e, t) => ({ source: SS, [t]: e }), t6 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = Q8);
};
t6();
var n6 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function xS(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = gs(), i = jp();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    O8();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : n6, u = YE(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = u, d.persistSelection = t;
    let f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let l = () => {
      d.remove(), document.body.style.overflow = f;
    };
    d.callback = (w) => {
      l(), e(n, w);
    }, d.cancelCallback = () => {
      var w;
      l(), (w = n.onCancel) == null || w.call(n);
    }, document.body.appendChild(d);
    let g = (w) => {
      w.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var Ul = xS(Y8), Hy = xS(K8);
function mi(e, t, n) {
  return Xp(xr(e, t), n);
}
function xr(e, t) {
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
      const r = s6(BigInt(`0x${Xt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Xt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Oy(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function il(e, t = 8) {
  return (typeof e == "bigint" ? e : xr(e, !1)).toString(16).padStart(t * 2, "0");
}
function gd(e) {
  return parseInt(e, 16);
}
function Xp(e, t = 16) {
  const n = il(e, t);
  return bn(n);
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
function Xt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += i6[n];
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
function pc(e) {
  return new TextEncoder().encode(e);
}
function Gp(e) {
  return new TextDecoder().decode(e);
}
function vS(e) {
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
function Uy(e) {
  if (e.some(c6))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function al(...e) {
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
  return al(...e.map((t) => typeof t == "number" ? Uy([t]) : t instanceof Array ? Uy(t) : t));
}
var Dy;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Dy || (Dy = {}));
var Fy;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Fy || (Fy = {}));
var jy;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(jy || (jy = {}));
const kS = 33, ef = 32;
function l6(e) {
  if (e.length < ef * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + ef * 2), r = e.slice(2 + ef * 2);
  return {
    recoveryId: gd(t),
    r: n,
    s: r
  };
}
function u6(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function d6(e) {
  const t = typeof e == "string" ? bn(e) : e;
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
function na(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var $h;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})($h || ($h = {}));
const m6 = $h.Mainnet, w6 = 128, b6 = 128, AS = 16, Vi = 32, Ih = 80, yd = 65, S6 = 32, x6 = 64, Pu = 34;
var st;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(st || (st = {}));
var zt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(zt || (zt = {}));
var Lh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Lh || (Lh = {}));
var Hr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Hr || (Hr = {}));
const fu = ["onChainOnly", "offChainOnly", "any"], Ry = {
  [fu[0]]: Hr.OnChainOnly,
  [fu[1]]: Hr.OffChainOnly,
  [fu[2]]: Hr.Any,
  [Hr.OnChainOnly]: Hr.OnChainOnly,
  [Hr.OffChainOnly]: Hr.OffChainOnly,
  [Hr.Any]: Hr.Any
};
function v6(e) {
  if (e in Ry)
    return Ry[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${fu.join(", ")}`);
}
var qo;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(qo || (qo = {}));
qo.Mainnet;
var wi;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(wi || (wi = {}));
var kr;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(kr || (kr = {}));
var Un;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Un || (Un = {}));
var Qt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Qt || (Qt = {}));
var ii;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ii || (ii = {}));
var En;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(En || (En = {}));
var rc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(rc || (rc = {}));
var Ch;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Ch || (Ch = {}));
var ra;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(ra || (ra = {}));
var zy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(zy || (zy = {}));
var Vy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Vy || (Vy = {}));
function Th(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function k6(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function ES(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function A6(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Th(e.outputLen), Th(e.blockLen);
}
function E6(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $6(e, t) {
  ES(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Di = {
  number: Th,
  bool: k6,
  bytes: ES,
  hash: A6,
  exists: E6,
  output: $6
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const tf = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Fo = (e, t) => e << 32 - t | e >>> t, I6 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!I6)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function L6(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function qp(e) {
  if (typeof e == "string" && (e = L6(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let $S = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function fa(e) {
  const t = (r) => e().update(qp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function C6(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
class Kp extends $S {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = tf(this.buffer);
  }
  update(t) {
    Di.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = qp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = tf(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Di.exists(this), Di.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    C6(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = tf(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const T6 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), IS = Uint8Array.from({ length: 16 }, (e, t) => t), N6 = IS.map((e) => (9 * e + 5) % 16);
let Yp = [IS], Wp = [N6];
for (let e = 0; e < 4; e++)
  for (let t of [Yp, Wp])
    t.push(t[e].map((n) => T6[n]));
const LS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), B6 = Yp.map((e, t) => e.map((n) => LS[t][n])), _6 = Wp.map((e, t) => e.map((n) => LS[t][n])), M6 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), P6 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Dl = (e, t) => e << t | e >>> 32 - t;
function Xy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Fl = new Uint32Array(16);
class H6 extends Kp {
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
      Fl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, x = M6[w], I = P6[w], j = Yp[w], H = Wp[w], L = B6[w], D = _6[w];
      for (let O = 0; O < 16; O++) {
        const U = Dl(r + Xy(w, o, a, d) + Fl[j[O]] + x, L[O]) + l | 0;
        r = l, l = d, d = Dl(a, 10) | 0, a = o, o = U;
      }
      for (let O = 0; O < 16; O++) {
        const U = Dl(s + Xy(v, i, u, f) + Fl[H[O]] + I, D[O]) + g | 0;
        s = g, g = f, f = Dl(u, 10) | 0, u = i, i = U;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Fl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const O6 = fa(() => new H6()), U6 = (e, t, n) => e & t ^ ~e & n, D6 = (e, t, n) => e & t ^ e & n ^ t & n, F6 = new Uint32Array([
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
]), Ys = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ws = new Uint32Array(64);
let CS = class extends Kp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ys[0] | 0, this.B = Ys[1] | 0, this.C = Ys[2] | 0, this.D = Ys[3] | 0, this.E = Ys[4] | 0, this.F = Ys[5] | 0, this.G = Ys[6] | 0, this.H = Ys[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ws[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ws[l - 15], w = Ws[l - 2], v = Fo(g, 7) ^ Fo(g, 18) ^ g >>> 3, x = Fo(w, 17) ^ Fo(w, 19) ^ w >>> 10;
      Ws[l] = x + Ws[l - 7] + v + Ws[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Fo(a, 6) ^ Fo(a, 11) ^ Fo(a, 25), w = f + g + U6(a, u, d) + F6[l] + Ws[l] | 0, x = (Fo(r, 2) ^ Fo(r, 13) ^ Fo(r, 22)) + D6(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ws.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class j6 extends CS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const md = fa(() => new CS());
fa(() => new j6());
const jl = BigInt(2 ** 32 - 1), Nh = BigInt(32);
function TS(e, t = !1) {
  return t ? { h: Number(e & jl), l: Number(e >> Nh & jl) } : { h: Number(e >> Nh & jl) | 0, l: Number(e & jl) | 0 };
}
function R6(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = TS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z6 = (e, t) => BigInt(e >>> 0) << Nh | BigInt(t >>> 0), V6 = (e, t, n) => e >>> n, X6 = (e, t, n) => e << 32 - n | t >>> n, G6 = (e, t, n) => e >>> n | t << 32 - n, q6 = (e, t, n) => e << 32 - n | t >>> n, K6 = (e, t, n) => e << 64 - n | t >>> n - 32, Y6 = (e, t, n) => e >>> n - 32 | t << 64 - n, W6 = (e, t) => t, J6 = (e, t) => e, Z6 = (e, t, n) => e << n | t >>> 32 - n, Q6 = (e, t, n) => t << n | e >>> 32 - n, eI = (e, t, n) => t << n - 32 | e >>> 64 - n, tI = (e, t, n) => e << n - 32 | t >>> 64 - n;
function nI(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const rI = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), oI = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, sI = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), iI = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, aI = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), cI = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ft = {
  fromBig: TS,
  split: R6,
  toBig: z6,
  shrSH: V6,
  shrSL: X6,
  rotrSH: G6,
  rotrSL: q6,
  rotrBH: K6,
  rotrBL: Y6,
  rotr32H: W6,
  rotr32L: J6,
  rotlSH: Z6,
  rotlSL: Q6,
  rotlBH: eI,
  rotlBL: tI,
  add: nI,
  add3L: rI,
  add3H: oI,
  add4L: sI,
  add4H: iI,
  add5H: cI,
  add5L: aI
}, [lI, uI] = Ft.split([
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
class wd extends Kp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: v, Hh: x, Hl: I } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, v, x, I) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = I | 0;
  }
  process(t, n) {
    for (let L = 0; L < 16; L++, n += 4)
      Js[L] = t.getUint32(n), Zs[L] = t.getUint32(n += 4);
    for (let L = 16; L < 80; L++) {
      const D = Js[L - 15] | 0, O = Zs[L - 15] | 0, U = Ft.rotrSH(D, O, 1) ^ Ft.rotrSH(D, O, 8) ^ Ft.shrSH(D, O, 7), se = Ft.rotrSL(D, O, 1) ^ Ft.rotrSL(D, O, 8) ^ Ft.shrSL(D, O, 7), Q = Js[L - 2] | 0, W = Zs[L - 2] | 0, b = Ft.rotrSH(Q, W, 19) ^ Ft.rotrBH(Q, W, 61) ^ Ft.shrSH(Q, W, 6), E = Ft.rotrSL(Q, W, 19) ^ Ft.rotrBL(Q, W, 61) ^ Ft.shrSL(Q, W, 6), Y = Ft.add4L(se, E, Zs[L - 7], Zs[L - 16]), R = Ft.add4H(Y, U, b, Js[L - 7], Js[L - 16]);
      Js[L] = R | 0, Zs[L] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: v, Gh: x, Gl: I, Hh: j, Hl: H } = this;
    for (let L = 0; L < 80; L++) {
      const D = Ft.rotrSH(l, g, 14) ^ Ft.rotrSH(l, g, 18) ^ Ft.rotrBH(l, g, 41), O = Ft.rotrSL(l, g, 14) ^ Ft.rotrSL(l, g, 18) ^ Ft.rotrBL(l, g, 41), U = l & w ^ ~l & x, se = g & v ^ ~g & I, Q = Ft.add5L(H, O, se, uI[L], Zs[L]), W = Ft.add5H(Q, j, D, U, lI[L], Js[L]), b = Q | 0, E = Ft.rotrSH(r, s, 28) ^ Ft.rotrBH(r, s, 34) ^ Ft.rotrBH(r, s, 39), Y = Ft.rotrSL(r, s, 28) ^ Ft.rotrBL(r, s, 34) ^ Ft.rotrBL(r, s, 39), R = r & o ^ r & a ^ o & a, ne = s & i ^ s & u ^ i & u;
      j = x | 0, H = I | 0, x = w | 0, I = v | 0, w = l | 0, v = g | 0, { h: l, l: g } = Ft.add(d | 0, f | 0, W | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const re = Ft.add3L(b, Y, ne);
      r = Ft.add3H(re, W, E, R), s = re | 0;
    }
    ({ h: r, l: s } = Ft.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ft.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ft.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ft.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ft.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: v } = Ft.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: x, l: I } = Ft.add(this.Gh | 0, this.Gl | 0, x | 0, I | 0), { h: j, l: H } = Ft.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, v, x, I, j, H);
  }
  roundClean() {
    Js.fill(0), Zs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class dI extends wd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class fI extends wd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class hI extends wd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
fa(() => new wd());
fa(() => new dI());
const pI = fa(() => new fI());
fa(() => new hI());
function Jp(e) {
  if (bn(e).byteLength != yd)
    throw Error("Invalid signature");
  return {
    type: st.MessageSignature,
    data: e
  };
}
function gI(e, t) {
  switch (e) {
    case Qt.SerializeP2PKH:
      switch (t) {
        case qo.Mainnet:
          return ii.MainnetSingleSig;
        case qo.Testnet:
          return ii.TestnetSingleSig;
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
          return ii.MainnetMultiSig;
        case qo.Testnet:
          return ii.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function Da(e, t) {
  return { type: st.Address, version: e, hash160: t };
}
function ai(e) {
  return la.c32address(e.version, e.hash160);
}
function bi(e, t, n) {
  const r = t || 1, s = n || w6;
  if (YS(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: st.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function cl(e) {
  const t = la.c32addressDecode(e);
  return {
    type: st.Address,
    version: t[0],
    hash160: t[1]
  };
}
function yI(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return mI(t, n);
  } else
    return NS(e);
}
function mI(e, t) {
  const n = cl(e), r = bi(t);
  return {
    type: st.Principal,
    prefix: ra.Contract,
    address: n,
    contractName: r
  };
}
function NS(e) {
  const t = cl(e);
  return {
    type: st.Principal,
    prefix: ra.Standard,
    address: t
  };
}
var Te;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Te || (Te = {}));
function wI(e) {
  if (e.type === Te.PrincipalStandard)
    return ai(e.address);
  if (e.type === Te.PrincipalContract)
    return `${ai(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function BS(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return SI(t, n);
  } else
    return Zp(e);
}
function Zp(e) {
  const t = cl(e);
  return { type: Te.PrincipalStandard, address: t };
}
function bI(e) {
  return { type: Te.PrincipalStandard, address: e };
}
function SI(e, t) {
  const n = cl(e), r = bi(t);
  return _S(n, r);
}
function _S(e, t) {
  if (pc(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: Te.PrincipalContract, address: e, contractName: t };
}
function nf(e, t = !1) {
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
      return Ar(e.value);
    case Te.ResponseErr:
      return Ar(e.value);
    case Te.ResponseOk:
      return Ar(e.value);
    case Te.PrincipalStandard:
    case Te.PrincipalContract:
      return wI(e);
    case Te.List:
      return e.list.map((r) => Ar(r));
    case Te.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Ar(e.data[r]);
      }), n;
    case Te.StringASCII:
      return e.data;
    case Te.StringUTF8:
      return e.data;
  }
}
function Ar(e) {
  switch (e.type) {
    case Te.ResponseErr:
      return { type: oi(e), value: nf(e, !0), success: !1 };
    case Te.ResponseOk:
      return { type: oi(e), value: nf(e, !0), success: !0 };
    default:
      return { type: oi(e), value: nf(e, !0) };
  }
}
function oi(e) {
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
      return `(optional ${oi(e.value)})`;
    case Te.ResponseErr:
      return `(response UnknownType ${oi(e.value)})`;
    case Te.ResponseOk:
      return `(response ${oi(e.value)} UnknownType)`;
    case Te.PrincipalStandard:
    case Te.PrincipalContract:
      return "principal";
    case Te.List:
      return `(list ${e.list.length} ${e.list.length ? oi(e.list[0]) : "UnknownType"})`;
    case Te.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${oi(e.data[t])})`).join(" ")})`;
    case Te.StringASCII:
      return `(string-ascii ${vS(e.data).length})`;
    case Te.StringUTF8:
      return `(string-utf8 ${pc(e.data).length})`;
  }
}
const MS = () => ({ type: Te.BoolTrue }), PS = () => ({ type: Te.BoolFalse }), xI = (e) => e ? MS() : PS(), Gy = BigInt("0xffffffffffffffffffffffffffffffff"), vI = BigInt(0), qy = BigInt("0x7fffffffffffffffffffffffffffffff"), Ky = BigInt("-170141183460469231731687303715884105728"), kI = (e) => {
  const t = xr(e, !0);
  if (t > qy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${qy}`);
  if (t < Ky)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Ky}`);
  return { type: Te.Int, value: t };
}, Fn = (e) => {
  const t = xr(e, !1);
  if (t < vI)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Gy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Gy}`);
  return { type: Te.UInt, value: t };
}, bd = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Te.Buffer, buffer: e };
};
function HS() {
  return { type: Te.OptionalNone };
}
function OS(e) {
  return { type: Te.OptionalSome, value: e };
}
function AI(e) {
  return { type: Te.ResponseErr, value: e };
}
function EI(e) {
  return { type: Te.ResponseOk, value: e };
}
function Qp(e) {
  return { type: Te.List, list: e };
}
function fr(e) {
  for (const t in e)
    if (!hL(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Te.Tuple, data: e };
}
const Gt = (e) => ({ type: Te.StringASCII, data: e }), $I = (e) => ({ type: Te.StringUTF8, data: e });
class US extends $S {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Di.hash(t);
    const r = qp(n);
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
    return Di.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Di.exists(this), Di.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const DS = (e, t, n) => new US(e, t).update(n).digest();
DS.create = (e, t) => new US(e, t);
Dn.hmacSha256Sync = (e, ...t) => {
  const n = DS.create(md, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function II(e, t = qo.Mainnet) {
  e = typeof e == "string" ? e : Xt(e);
  const n = gI(Qt.SerializeP2PKH, t), r = Da(n, WS(bn(e)));
  return ai(r);
}
function oc(e) {
  return {
    type: st.PublicKey,
    data: bn(e)
  };
}
function FS(e, t, n = En.Compressed) {
  const r = l6(t.data), s = new Jr(Oy(r.r), Oy(r.s)), o = Vt.fromSignature(e, s, r.recoveryId), i = n === En.Compressed;
  return o.toHex(i);
}
function LI(e, t, n = En.Compressed) {
  return FS(e, { ...t, data: u6(t.data) }, n);
}
function CI(e) {
  return { type: st.PublicKey, data: e };
}
function gc(e) {
  return !Xt(e.data).startsWith("04");
}
function Hu(e) {
  return e.data.slice();
}
function TI(e) {
  const t = _I(e), n = nl(t.data.slice(0, 32), t.compressed);
  return oc(Xt(n));
}
function NI(e) {
  const t = typeof e == "string" ? e : Xt(e), n = Vt.fromHex(t).toHex(!0);
  return oc(n);
}
function BI(e) {
  const t = typeof e == "string" ? e : Xt(e), n = Vt.fromHex(t).toHex(!1);
  return oc(n);
}
function Bh(e) {
  const t = e.readUInt8(), n = t === 4 ? x6 : S6;
  return CI(zn([t, e.readBytes(n)]));
}
function _I(e) {
  const t = d6(e), n = t.length == kS;
  return { data: t, compressed: n };
}
function MI(e, t) {
  const [n, r] = Ju(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = il(r, 1) + Jr.fromHex(n).toCompactHex();
  return Jp(o);
}
function PI(e) {
  return TI(e.data);
}
function HI(e, t, n) {
  return typeof e == "string" && (e = BS(e)), typeof n == "string" && (n = Jy(n)), {
    type: st.Payload,
    payloadType: zt.TokenTransfer,
    recipient: e,
    amount: xr(t, !1),
    memo: n ?? Jy("")
  };
}
function OI(e, t, n, r) {
  return typeof e == "string" && (e = cl(e)), typeof t == "string" && (t = bi(t)), typeof n == "string" && (n = bi(n)), {
    type: st.Payload,
    payloadType: zt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function Yy(e, t, n) {
  return typeof e == "string" && (e = bi(e)), typeof t == "string" && (t = GI(t)), typeof n == "number" ? {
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
function UI() {
  return { type: st.Payload, payloadType: zt.PoisonMicroblock };
}
function Wy(e, t) {
  if (e.byteLength != Vi)
    throw Error(`Coinbase buffer size must be ${Vi} bytes`);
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
function DI(e, t, n) {
  if (e.byteLength != Vi)
    throw Error(`Coinbase buffer size must be ${Vi} bytes`);
  if (n.byteLength != Ih)
    throw Error(`VRF proof buffer size must be ${Ih} bytes`);
  return {
    type: st.Payload,
    payloadType: zt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Te.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var _h;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(_h || (_h = {}));
function FI(e, t, n, r, s, o, i) {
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
function jS(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case zt.TokenTransfer:
      t.push(Cn(e.recipient)), t.push(mi(e.amount, !1, 8)), t.push(ls(e.memo));
      break;
    case zt.ContractCall:
      t.push(ls(e.contractAddress)), t.push(ls(e.contractName)), t.push(ls(e.functionName));
      const n = new Uint8Array(4);
      na(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Cn(r));
      });
      break;
    case zt.SmartContract:
      t.push(ls(e.contractName)), t.push(ls(e.codeBody));
      break;
    case zt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ls(e.contractName)), t.push(ls(e.codeBody));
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
      t.push(e.coinbaseBytes), t.push(Cn(e.recipient ? OS(e.recipient) : HS())), t.push(e.vrfProof);
      break;
    case zt.TenureChange:
      t.push(bn(e.tenureHash)), t.push(bn(e.previousTenureHash)), t.push(bn(e.burnViewHash)), t.push(bn(e.previousTenureEnd)), t.push(na(new Uint8Array(4), e.previousTenureBlocks)), t.push(g6(new Uint8Array(1), e.cause)), t.push(bn(e.publicKeyHash));
      break;
  }
  return zn(t);
}
function jI(e) {
  switch (e.readUInt8Enum(zt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case zt.TokenTransfer:
      const n = lo(e), r = xr(e.readBytes(8), !1), s = zS(e);
      return HI(n, r, s);
    case zt.ContractCall:
      const o = sc(e), i = co(e), a = co(e), u = [], d = e.readUInt32BE();
      for (let L = 0; L < d; L++) {
        const D = lo(e);
        u.push(D);
      }
      return OI(o, i, a, u);
    case zt.SmartContract:
      const f = co(e), l = co(e, 4, 1e5);
      return Yy(f, l);
    case zt.VersionedSmartContract: {
      const L = e.readUInt8Enum(Lh, (U) => {
        throw new Error(`Cannot recognize ClarityVersion: ${U}`);
      }), D = co(e), O = co(e, 4, 1e5);
      return Yy(D, O, L);
    }
    case zt.PoisonMicroblock:
      return UI();
    case zt.Coinbase: {
      const L = e.readBytes(Vi);
      return Wy(L);
    }
    case zt.CoinbaseToAltRecipient: {
      const L = e.readBytes(Vi), D = lo(e);
      return Wy(L, D);
    }
    case zt.NakamotoCoinbase: {
      const L = e.readBytes(Vi), D = lo(e), O = e.readBytes(Ih);
      return DI(L, D, O);
    }
    case zt.TenureChange:
      const g = Xt(e.readBytes(20)), w = Xt(e.readBytes(20)), v = Xt(e.readBytes(20)), x = Xt(e.readBytes(32)), I = e.readUInt32BE(), j = e.readUInt8Enum(_h, (L) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${L}`);
      }), H = Xt(e.readBytes(20));
      return FI(g, w, v, x, I, j, H);
  }
}
class Sd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class Mi extends Sd {
  constructor(t) {
    super(t);
  }
}
class Wr extends Sd {
  constructor(t) {
    super(t);
  }
}
class Ou extends Sd {
  constructor(t) {
    super(t);
  }
}
class Fi extends Sd {
  constructor(t) {
    super(t);
  }
}
var Eo;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Eo || (Eo = {}));
function Mh(e) {
  return Jp(Xt(e.readBytes(yd)));
}
function Fa(e, t) {
  return {
    pubKeyEncoding: e,
    type: st.TransactionAuthField,
    contents: t
  };
}
function RI(e) {
  const t = e.readUInt8Enum(Eo, (n) => {
    throw new Wr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case Eo.PublicKeyCompressed:
      return Fa(En.Compressed, Bh(e));
    case Eo.PublicKeyUncompressed:
      return Fa(En.Uncompressed, BI(Bh(e).data));
    case Eo.SignatureCompressed:
      return Fa(En.Compressed, Mh(e));
    case Eo.SignatureUncompressed:
      return Fa(En.Uncompressed, Mh(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function e0(e) {
  return bn(e.data);
}
function zI(e) {
  const t = [];
  switch (e.contents.type) {
    case st.PublicKey:
      t.push(e.pubKeyEncoding === En.Compressed ? Eo.PublicKeyCompressed : Eo.PublicKeyUncompressed), t.push(Hu(NI(e.contents.data)));
      break;
    case st.MessageSignature:
      t.push(e.pubKeyEncoding === En.Compressed ? Eo.SignatureCompressed : Eo.SignatureUncompressed), t.push(e0(e.contents));
      break;
  }
  return zn(t);
}
function ls(e) {
  switch (e.type) {
    case st.Address:
      return ll(e);
    case st.Principal:
      return RS(e);
    case st.LengthPrefixedString:
      return ic(e);
    case st.MemoString:
      return qI(e);
    case st.AssetInfo:
      return VS(e);
    case st.PostCondition:
      return GS(e);
    case st.PublicKey:
      return Hu(e);
    case st.LengthPrefixedList:
      return r0(e);
    case st.Payload:
      return jS(e);
    case st.TransactionAuthField:
      return zI(e);
    case st.MessageSignature:
      return e0(e);
  }
}
function VI() {
  return {
    type: st.Address,
    version: ii.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function t0(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Qt.SerializeP2PKH || t === Qt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Qt.SerializeP2WPKH || t === Qt.SerializeP2WSH || t === Qt.SerializeP2WSHNonSequential) && !r.every(gc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Qt.SerializeP2PKH:
      return Da(e, WS(r[0].data));
    case Qt.SerializeP2WPKH:
      return Da(e, uL(r[0].data));
    case Qt.SerializeP2SH:
    case Qt.SerializeP2SHNonSequential:
      return Da(e, dL(n, r.map(Hu)));
    case Qt.SerializeP2WSH:
    case Qt.SerializeP2WSHNonSequential:
      return Da(e, fL(n, r.map(Hu)));
  }
}
function ll(e) {
  const t = [];
  return t.push(bn(il(e.version, 1))), t.push(bn(e.hash160)), zn(t);
}
function sc(e) {
  const t = gd(Xt(e.readBytes(1))), n = Xt(e.readBytes(20));
  return { type: st.Address, version: t, hash160: n };
}
function RS(e) {
  const t = [];
  return t.push(e.prefix), t.push(ll(e.address)), e.prefix === ra.Contract && t.push(ic(e.contractName)), zn(t);
}
function XI(e) {
  const t = e.readUInt8Enum(ra, (s) => {
    throw new Wr(`Unexpected Principal payload type: ${s}`);
  }), n = sc(e);
  if (t === ra.Standard)
    return { type: st.Principal, prefix: t, address: n };
  const r = co(e);
  return {
    type: st.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function ic(e) {
  const t = [], n = pc(e.content), r = n.byteLength;
  return t.push(bn(il(r, e.lengthPrefixBytes))), t.push(n), zn(t);
}
function co(e, t, n) {
  t = t || 1;
  const r = gd(Xt(e.readBytes(t))), s = Gp(e.readBytes(r));
  return bi(s, t, n ?? 128);
}
function GI(e) {
  return bi(e, 4, 1e5);
}
function Jy(e) {
  if (e && YS(e, Pu))
    throw new Error(`Memo exceeds maximum length of ${Pu} bytes`);
  return { type: st.MemoString, content: e };
}
function qI(e) {
  const t = [], n = pc(e.content), r = lL(Xt(n), Pu * 2);
  return t.push(bn(r)), zn(t);
}
function zS(e) {
  let t = Gp(e.readBytes(Pu));
  return t = t.replace(/\u0000*$/, ""), { type: st.MemoString, content: t };
}
function VS(e) {
  const t = [];
  return t.push(ll(e.address)), t.push(ic(e.contractName)), t.push(ic(e.assetName)), zn(t);
}
function Ph(e) {
  return {
    type: st.AssetInfo,
    address: sc(e),
    contractName: co(e),
    assetName: co(e)
  };
}
function n0(e, t) {
  return {
    type: st.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function r0(e) {
  const t = e.values, n = [];
  n.push(bn(il(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ls(r));
  return zn(n);
}
function XS(e, t, n) {
  const r = gd(Xt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case st.Address:
        s.push(sc(e));
        break;
      case st.LengthPrefixedString:
        s.push(co(e));
        break;
      case st.MemoString:
        s.push(zS(e));
        break;
      case st.AssetInfo:
        s.push(Ph(e));
        break;
      case st.PostCondition:
        s.push(KI(e));
        break;
      case st.PublicKey:
        s.push(Bh(e));
        break;
      case st.TransactionAuthField:
        s.push(RI(e));
        break;
    }
  return n0(s, n);
}
function GS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(RS(e.principal)), (e.conditionType === kr.Fungible || e.conditionType === kr.NonFungible) && t.push(VS(e.assetInfo)), e.conditionType === kr.NonFungible && t.push(Cn(e.assetName)), t.push(e.conditionCode), e.conditionType === kr.STX || e.conditionType === kr.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Mi("The post-condition amount may not be larger than 8 bytes");
    t.push(mi(e.amount, !1, 8));
  }
  return zn(t);
}
function KI(e) {
  const t = e.readUInt8Enum(kr, (i) => {
    throw new Wr(`Could not read ${i} as PostConditionType`);
  }), n = XI(e);
  let r, s, o;
  switch (t) {
    case kr.STX:
      return r = e.readUInt8Enum(rc, (a) => {
        throw new Wr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Xt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: kr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case kr.Fungible:
      return s = Ph(e), r = e.readUInt8Enum(rc, (a) => {
        throw new Wr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Xt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: kr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case kr.NonFungible:
      s = Ph(e);
      const i = lo(e);
      return r = e.readUInt8Enum(Ch, (a) => {
        throw new Wr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: st.PostCondition,
        conditionType: kr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Zo(e, t) {
  return zn([e, t]);
}
function YI(e) {
  return new Uint8Array([e.type]);
}
function WI(e) {
  return e.type === Te.OptionalNone ? new Uint8Array([e.type]) : Zo(e.type, Cn(e.value));
}
function JI(e) {
  const t = new Uint8Array(4);
  return na(t, e.buffer.length, 0), Zo(e.type, al(t, e.buffer));
}
function ZI(e) {
  const t = Xp(r6(e.value, BigInt(b6)), AS);
  return Zo(e.type, t);
}
function QI(e) {
  const t = Xp(e.value, AS);
  return Zo(e.type, t);
}
function eL(e) {
  return Zo(e.type, ll(e.address));
}
function tL(e) {
  return Zo(e.type, al(ll(e.address), ic(e.contractName)));
}
function nL(e) {
  return Zo(e.type, Cn(e.value));
}
function rL(e) {
  const t = [], n = new Uint8Array(4);
  na(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = Cn(r);
    t.push(s);
  }
  return Zo(e.type, zn(t));
}
function oL(e) {
  const t = [], n = new Uint8Array(4);
  na(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = bi(s);
    t.push(ic(o));
    const i = Cn(e.data[s]);
    t.push(i);
  }
  return Zo(e.type, zn(t));
}
function qS(e, t) {
  const n = [], r = t == "ascii" ? vS(e.data) : pc(e.data), s = new Uint8Array(4);
  return na(s, r.length, 0), n.push(s), n.push(r), Zo(e.type, zn(n));
}
function sL(e) {
  return qS(e, "ascii");
}
function iL(e) {
  return qS(e, "utf8");
}
function Cn(e) {
  switch (e.type) {
    case Te.BoolTrue:
    case Te.BoolFalse:
      return YI(e);
    case Te.OptionalNone:
    case Te.OptionalSome:
      return WI(e);
    case Te.Buffer:
      return JI(e);
    case Te.UInt:
      return QI(e);
    case Te.Int:
      return ZI(e);
    case Te.PrincipalStandard:
      return eL(e);
    case Te.PrincipalContract:
      return tL(e);
    case Te.ResponseOk:
    case Te.ResponseErr:
      return nL(e);
    case Te.List:
      return rL(e);
    case Te.Tuple:
      return oL(e);
    case Te.StringASCII:
      return sL(e);
    case Te.StringUTF8:
      return iL(e);
    default:
      throw new Mi("Unable to serialize. Invalid Clarity Value.");
  }
}
function aL(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Zy = /* @__PURE__ */ new Map();
function KS(e, t) {
  const n = Zy.get(e);
  if (n !== void 0)
    return n(t);
  const r = aL(e);
  return Zy.set(e, r), KS(e, t);
}
class Oc {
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
    if (KS(t, r))
      return r;
    throw n(r);
  }
}
function lo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Oc(bn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Oc(e) : t = e;
  switch (t.readUInt8Enum(Te, (r) => {
    throw new Wr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Te.Int:
      return kI(t.readBytes(16));
    case Te.UInt:
      return Fn(t.readBytes(16));
    case Te.Buffer:
      const r = t.readUInt32BE();
      return bd(t.readBytes(r));
    case Te.BoolTrue:
      return MS();
    case Te.BoolFalse:
      return PS();
    case Te.PrincipalStandard:
      const s = sc(t);
      return bI(s);
    case Te.PrincipalContract:
      const o = sc(t), i = co(t);
      return _S(o, i);
    case Te.ResponseOk:
      return EI(lo(t));
    case Te.ResponseErr:
      return AI(lo(t));
    case Te.OptionalNone:
      return HS();
    case Te.OptionalSome:
      return OS(lo(t));
    case Te.List:
      const a = t.readUInt32BE(), u = [];
      for (let x = 0; x < a; x++)
        u.push(lo(t));
      return Qp(u);
    case Te.Tuple:
      const d = t.readUInt32BE(), f = {};
      for (let x = 0; x < d; x++) {
        const I = co(t).content;
        if (I === void 0)
          throw new Wr('"content" is undefined');
        f[I] = lo(t);
      }
      return fr(f);
    case Te.StringASCII:
      const l = t.readUInt32BE(), g = a6(t.readBytes(l));
      return Gt(g);
    case Te.StringUTF8:
      const w = t.readUInt32BE(), v = Gp(t.readBytes(w));
      return $I(v);
    default:
      throw new Wr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const cL = (e) => e.length % 2 == 0 ? e : `0${e}`, lL = (e, t) => e.padEnd(t, "0"), YS = (e, t) => e ? pc(e).length > t : !1;
function Hh(e) {
  return h1(e);
}
const Yc = (e) => O6(md(e)), o0 = (e) => Xt(pI(e)), WS = (e) => Xt(Yc(e)), uL = (e) => {
  const t = Yc(e), n = al(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Yc(n);
  return Xt(r);
}, dL = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Yc(r);
  return Xt(s);
}, fL = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = md(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = zn(o), a = Yc(i);
  return Xt(a);
};
function hL(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function JS(e) {
  const t = Cn(e);
  return `0x${Xt(t)}`;
}
function pL(e) {
  return lo(e);
}
const fi = (e) => {
  try {
    return la.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function s0() {
  return {
    type: st.MessageSignature,
    data: Xt(new Uint8Array(yd))
  };
}
function ZS(e, t, n, r) {
  const s = t0(0, e, 1, [oc(t)]).hash160, o = gc(oc(t)) ? En.Compressed : En.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: xr(n, !1),
    fee: xr(r, !1),
    keyEncoding: o,
    signature: s0()
  };
}
function Wc(e) {
  return "signature" in e;
}
function Qy(e) {
  return e === Qt.SerializeP2SH || e === Qt.SerializeP2WSH;
}
function gL(e) {
  return e === Qt.SerializeP2SHNonSequential || e === Qt.SerializeP2WSHNonSequential;
}
function em(e) {
  const t = Hh(e);
  return t.nonce = 0, t.fee = 0, Wc(t) ? t.signature = s0() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function yL(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    mi(e.nonce, !1, 8),
    mi(e.fee, !1, 8),
    e.keyEncoding,
    e0(e.signature)
  ];
  return zn(t);
}
function mL(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    mi(e.nonce, !1, 8),
    mi(e.fee, !1, 8)
  ], n = n0(e.fields);
  t.push(r0(n));
  const r = new Uint8Array(2);
  return h6(r, e.signaturesRequired, 0), t.push(r), zn(t);
}
function wL(e, t) {
  const n = Xt(t.readBytes(20)), r = BigInt(`0x${Xt(t.readBytes(8))}`), s = BigInt(`0x${Xt(t.readBytes(8))}`), o = t.readUInt8Enum(En, (a) => {
    throw new Wr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Qt.SerializeP2WPKH && o != En.Compressed)
    throw new Wr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Mh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function bL(e, t) {
  const n = Xt(t.readBytes(20)), r = BigInt("0x" + Xt(t.readBytes(8))), s = BigInt("0x" + Xt(t.readBytes(8))), o = XS(t, st.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case st.PublicKey:
        gc(d.contents) || (i = !0);
        break;
      case st.MessageSignature:
        if (d.pubKeyEncoding === En.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Fi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === Qt.SerializeP2WSH || e === Qt.SerializeP2WSHNonSequential))
    throw new Fi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function rf(e) {
  return Wc(e) ? yL(e) : mL(e);
}
function of(e) {
  const t = e.readUInt8Enum(Qt, (n) => {
    throw new Wr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Qt.SerializeP2PKH || t === Qt.SerializeP2WPKH ? wL(t, e) : bL(t, e);
}
function QS(e, t, n, r) {
  const o = e + Xt(new Uint8Array([t])) + Xt(mi(n, !1, 8)) + Xt(mi(r, !1, 8));
  if (bn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return o0(bn(o));
}
function e2(e, t, n) {
  const r = 33 + yd, s = gc(t) ? En.Compressed : En.Uncompressed, o = e + cL(s.toString(16)) + n.data, i = bn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return o0(i);
}
function SL(e, t, n, r, s) {
  const o = QS(e, t, n, r), i = MI(s, o), a = PI(s), u = e2(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function t2(e, t, n, r, s, o) {
  const i = QS(e, t, n, r), a = oc(FS(i, o, s)), u = e2(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function xL() {
  const e = ZS(Qt.SerializeP2PKH, "", 0, 0);
  return e.signer = VI().hash160, e.keyEncoding = En.Compressed, e.signature = s0(), e;
}
function tm(e, t, n) {
  return Wc(e) ? vL(e, t, n) : kL(e, t, n);
}
function vL(e, t, n) {
  const { pubKey: r, nextSigHash: s } = t2(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = t0(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Fi(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function kL(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case st.PublicKey:
        gc(u.contents) || (o = !0), r.push(u.contents);
        break;
      case st.MessageSignature:
        u.pubKeyEncoding === En.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = t2(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents);
        if (Qy(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Fi("Too many signatures");
        break;
    }
  if (Qy(e.hashMode) && i !== e.signaturesRequired || gL(e.hashMode) && i < e.signaturesRequired)
    throw new Fi("Incorrect number of signatures");
  if (o && (e.hashMode === Qt.SerializeP2WSH || e.hashMode === Qt.SerializeP2WSHNonSequential))
    throw new Fi("Uncompressed keys are not allowed in this hash mode");
  const a = t0(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Fi(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function n2(e) {
  return {
    authType: Un.Standard,
    spendingCondition: e
  };
}
function r2(e, t) {
  return {
    authType: Un.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || ZS(Qt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function nm(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Un.Standard:
        return n2(em(e.spendingCondition));
      case Un.Sponsored:
        return r2(em(e.spendingCondition), xL());
      default:
        throw new Ou("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function AL(e, t) {
  switch (e.authType) {
    case Un.Standard:
      return tm(e.spendingCondition, t, Un.Standard);
    case Un.Sponsored:
      return tm(e.spendingCondition, t, Un.Standard);
    default:
      throw new Ou("Invalid origin auth type");
  }
}
function EL(e, t) {
  switch (e.authType) {
    case Un.Standard:
      const n = {
        ...e.spendingCondition,
        fee: xr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Un.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: xr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function $L(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: xr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function IL(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: xr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function LL(e, t) {
  const n = {
    ...t,
    nonce: xr(t.nonce, !1),
    fee: xr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function CL(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Un.Standard:
      t.push(rf(e.spendingCondition));
      break;
    case Un.Sponsored:
      t.push(rf(e.spendingCondition)), t.push(rf(e.sponsorSpendingCondition));
      break;
  }
  return zn(t);
}
function TL(e) {
  const t = e.readUInt8Enum(Un, (r) => {
    throw new Wr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Un.Standard:
      return n = of(e), n2(n);
    case Un.Sponsored:
      n = of(e);
      const r = of(e);
      return r2(n, r);
  }
}
function NL(e, t, n) {
  return typeof e == "string" && (e = yI(e)), {
    type: st.PostCondition,
    conditionType: kr.STX,
    principal: e,
    conditionCode: t,
    amount: xr(n, !1)
  };
}
class BL {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: xr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? m6, this.postConditionMode = o ?? wi.Deny, this.postConditions = s ?? n0([]), i)
      this.anchorMode = v6(i);
    else
      switch (r.payloadType) {
        case zt.Coinbase:
        case zt.CoinbaseToAltRecipient:
        case zt.NakamotoCoinbase:
        case zt.PoisonMicroblock:
        case zt.TenureChange:
          this.anchorMode = Hr.OnChainOnly;
          break;
        case zt.ContractCall:
        case zt.SmartContract:
        case zt.VersionedSmartContract:
        case zt.TokenTransfer:
          this.anchorMode = Hr.Any;
          break;
      }
  }
  signBegin() {
    const t = Hh(this);
    return t.auth = nm(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Hh(this);
    return t.auth = nm(t.auth), t.txid();
  }
  verifyOrigin() {
    return AL(this.auth, this.verifyBegin());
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
    if (n && !Wc(n)) {
      const r = gc(t);
      n.fields.push(Fa(r ? En.Compressed : En.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = SL(n, r, t.fee, t.nonce, s);
    return Wc(t) ? t.signature = o : t.fields.push(Fa(s.data.byteLength === kS ? En.Compressed : En.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return o0(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Ou("Cannot sponsor sign a non-sponsored transaction");
    this.auth = LL(this.auth, t);
  }
  setFee(t) {
    this.auth = EL(this.auth, t);
  }
  setNonce(t) {
    this.auth = $L(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Ou("Cannot sponsor sign a non-sponsored transaction");
    this.auth = IL(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new Mi('"version" is undefined');
    if (this.chainId === void 0)
      throw new Mi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Mi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new Mi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new Mi('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return na(n, this.chainId, 0), t.push(n), t.push(CL(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(r0(this.postConditions)), t.push(jS(this.payload)), zn(t);
  }
}
function ni(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Oc(bn(e.slice(2))) : t = new Oc(bn(e)) : e instanceof Uint8Array ? t = new Oc(e) : t = e;
  const n = t.readUInt8Enum(qo, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = TL(t), o = t.readUInt8Enum(Hr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(wi, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = XS(t, st.PostCondition), u = jI(t);
  return new BL(n, s, u, a, i, o, r);
}
function _L(e, t, n) {
  return NL(NS(e), t, n);
}
const ML = xI, Uc = Fn, PL = bd, HL = new Uint8Array([83, 73, 80, 48, 49, 56]);
function rm(e) {
  return md(Cn(e));
}
function OL(e) {
  return !(e.type !== Te.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === Te.StringASCII) || e.data["chain-id"].type !== Te.UInt);
}
function UL({ message: e, domain: t }) {
  const n = rm(e);
  if (!OL(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = rm(t);
  return al(HL, r, n);
}
const o2 = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, DL = /* @__PURE__ */ new Set([4001, -31001]), FL = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], jL = ["result", "data", "payload", "response", "params"], om = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], xd = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), ha = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, hs = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, RL = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), s2 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => RL(o, r)) === s
  );
}, i2 = (e) => e ? s2(ha()).some(
  (t) => {
    var n;
    return t.id === e && (xd(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, a2 = () => {
  if (typeof window > "u")
    return;
  const e = ha(), t = s2(e).filter(
    (n) => {
      var r;
      return xd(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = hs(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of FL) {
    const r = hs(e, n) ?? (e === window ? void 0 : hs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, zL = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = ha(), n = hs(t, e) ?? (t === window ? void 0 : hs(window, e)) ?? id(e);
  if (n)
    return n;
  if (xd(e) || i2(e))
    return a2();
}, ci = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, VL = ["blockstack-session", "blockstack"], XL = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of VL) {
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
XL();
const vd = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, qr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, GL = (e) => {
  const t = qr(e);
  if (!t)
    return null;
  const n = vd(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, qL = (e) => {
  const t = qr(e);
  if (!t)
    return null;
  const n = vd(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Uu = (e, t = "mainnet") => {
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
      return Uu(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Uu(r, t);
  }
  return t;
}, Io = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, KL = (e) => typeof e == "string" ? vd(e) : o2(Cn(e)), YL = (e) => typeof e == "string" ? vd(e) : o2(GS(e)), WL = (e) => e === wi.Allow ? "allow" : "deny", Jc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return fi(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = Jc(s, t + 1);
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
    const o = Jc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && fi(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && fi(n.testnet) ? n.testnet.trim() : null;
}, Oh = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, i0 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && DL.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, oa = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = qr(n == null ? void 0 : n.message) ?? qr(t.message) ?? qr(t.error) ?? qr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, ac = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw oa(t);
    if (t.status === "error")
      throw oa(t.result ?? t);
  }
  return e;
}, Uh = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return ac(r);
  } catch (r) {
    throw oa(r);
  }
}, a0 = () => a2(), c0 = () => {
  if (typeof window > "u")
    return;
  const e = ha();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = hs(e, t) ?? (e === window ? void 0 : hs(window, t));
    if (n)
      return n;
  }
}, sm = () => {
  if (typeof window > "u")
    return;
  const e = c0();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = ha();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = hs(t, n) ?? (t === window ? void 0 : hs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, za = (e) => {
  var r, s;
  const t = gs();
  if (xd(t) || i2(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = ha() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === a0();
}, sf = (e) => {
  const t = qL(e);
  if (!t)
    return null;
  try {
    const n = ni(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Du = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = sf(e), r = GL(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? qr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const u = Du(a, t + 1);
      if (u)
        return u;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of om)
    if (sf(s[a])) {
      o = qr(s[a]);
      break;
    }
  const i = qr(s.txId) || qr(s.txid) || qr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? qr(s.txRaw) ?? void 0
    };
  for (const a of om) {
    const u = sf(s[a]);
    if (u)
      return {
        ...s,
        txId: u,
        txid: u,
        txRaw: qr(s[a]) ?? void 0
      };
  }
  for (const a of jL) {
    const u = s[a], d = Du(u, t + 1);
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
}, Dc = (e) => {
  const t = Du(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, JL = (e) => {
  const t = Du(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, ZL = (e) => ({
  ...e,
  fee: Io(e.fee),
  nonce: Io(e.nonce),
  sponsored: e.sponsored === !0
}), QL = (e) => ({
  ...e,
  fee: Io(e.fee),
  nonce: Io(e.nonce),
  sponsored: e.sponsored === !0
}), c2 = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => YL(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => KL(n)),
    network: Uu(e.network),
    address: e.stxAddress,
    fee: Io(e.fee),
    nonce: Io(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: WL(e.postConditionMode),
    postConditions: t
  };
}, eC = (e) => {
  const t = c2(e);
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
}, im = (e) => ({
  recipient: e.recipient,
  amount: Io(e.amount) ?? "0",
  memo: e.memo,
  network: Uu(e.network),
  address: e.stxAddress,
  fee: Io(e.fee),
  nonce: Io(e.nonce),
  sponsored: e.sponsored ?? !1
}), l2 = "WALLET_ADDRESS_MISMATCH";
let am = 9e4;
const tC = 45e3;
let Fc = null;
const Dh = (e) => {
  e && (Fc = { address: e, at: Date.now() });
}, nC = () => {
  Fc = null;
}, rC = () => Fc && Date.now() - Fc.at <= tC ? Fc.address : null, oC = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, sC = async (e) => {
  nC();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = ac(await e.request("wallet_connect")), n = Jc(t);
  return Dh(n), n;
}, u2 = async (e, t, n, r) => {
  try {
    return ac(await e.request(t, n));
  } catch (s) {
    const o = oa(s);
    if (!oC(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await sC(e);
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
        { code: i ? l2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return ac(await e.request(t, n));
    } catch (a) {
      throw oa(a);
    }
  }
};
let cm = 3e4;
const iC = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${cm / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, cm);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, d2 = async (e, t, n) => {
  const r = (u, d) => {
    if (t && u !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${u} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: l2 }
      );
    return u;
  }, s = rC();
  if (s)
    return ci(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ci(n, "account-read");
  try {
    const u = ac(
      await iC(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Jc(u), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (u) {
    if (i0(u))
      throw oa(u);
    ci(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: u instanceof Error ? u.message : String(u)
    });
  }
  if (o)
    return Dh(o), r(o, "wallet_getAccount");
  let i;
  ci(n, "account-reconnect");
  try {
    i = ac(await e.request("wallet_connect"));
  } catch (u) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: u instanceof Error ? u.message : String(u)
    }), oa(u);
  }
  const a = Jc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Dh(a), r(a, "wallet_connect");
}, aC = async (e, t) => {
  if (!za(e)) {
    ci(t.onProgress, "signing-request");
    const u = await Uh(
      e,
      "stx_callContract",
      c2(t)
    );
    return Dc(u);
  }
  const n = a0();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var f;
    s = await d2(n, t.stxAddress, t.onProgress), r = "stx_callContract", ci(t.onProgress, "signing-request");
    const u = eC(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: gs(),
      contract: u.contract,
      functionName: u.functionName,
      functionArgCount: u.functionArgs.length,
      postConditionMode: u.postConditionMode,
      postConditionCount: ((f = u.postConditions) == null ? void 0 : f.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const d = await u2(
      n,
      "stx_callContract",
      u,
      t.stxAddress ?? s
    );
    return Dc(d);
  };
  let i;
  const a = new Promise((u, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              am / 1e3
            )}s (provider=${gs() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, am);
  });
  try {
    return await Promise.race([o(), a]);
  } finally {
    i && clearTimeout(i);
  }
}, cC = async (e, t) => {
  if (!za(e)) {
    const o = await Uh(
      e,
      "stx_transferStx",
      im(t)
    );
    return Dc(o);
  }
  const n = c0();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Uh(
      n,
      "stx_transferStx",
      im(t)
    );
    return Dc(o);
  }
  const r = a0();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await d2(r, t.stxAddress);
  const s = await u2(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: Io(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: Io(t.fee) } : {}
    },
    t.stxAddress
  );
  return Dc(s);
}, lC = () => gs(), l0 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = gs(), t = e ? zL(e) : void 0;
  if (t)
    return t;
  const n = ha() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, uC = (e, t) => {
  const n = l0(), r = ZL(e);
  return ci(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ci(e.onProgress, "legacy-request"), Hy(r, t)) : void aC(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Oh(s) && !za(n)) {
      Hy(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), i0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, lm = (e, t) => {
  const n = l0(), r = QL({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, JL(s));
    }
  });
  if (!n || typeof n.request != "function")
    return Ul(r, t);
  if (za(n) && !c0()) {
    const s = sm();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: gs(),
        route: "legacy-transaction-request"
      }), Ul(r, s);
  }
  return void cC(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Oh(s) && za(n)) {
      const a = sm();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: gs(),
          route: "legacy-transaction-request"
        }), Ul(r, a);
        return;
      }
    }
    if (Oh(s) && !za(n)) {
      Ul(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), i0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, dC = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), um = (e) => JS(e).replace(/^0x/, ""), dm = "This wallet cannot sign messages. Try Xverse or Leather.", fm = (e) => typeof (e == null ? void 0 : e.request) == "function", hm = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", fC = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, hC = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function pC(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: um(t.message),
    domain: um(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function gC(e, t) {
  const n = await J8({
    domain: t.domain,
    message: t.message,
    network: pd(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? dC()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Rl(e) {
  var s, o;
  const t = lC() || "", n = /xverse/i.test(t);
  let r = l0();
  if (n && !hm(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (hm(r))
    try {
      return await gC(r, e);
    } catch (i) {
      if (n || !fm(r) || !hC(i)) throw i;
    }
  if (!n && fm(r))
    try {
      return await pC(r, e);
    } catch (i) {
      throw fC(i) ? new Error(dm) : i;
    }
  throw new Error(dm);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function yC(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function kd(e, ...t) {
  if (!yC(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function pm(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function mC(e, t) {
  kd(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Fh(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function af(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function jo(e, t) {
  return e << 32 - t | e >>> t;
}
const wC = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", bC = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function u0(e) {
  if (kd(e), wC)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += bC[e[n]];
  return t;
}
function SC(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function f2(e) {
  return typeof e == "string" && (e = SC(e)), kd(e), e;
}
class xC {
}
function vC(e) {
  const t = (r) => e().update(f2(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function kC(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function AC(e, t, n) {
  return e & t ^ ~e & n;
}
function EC(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class $C extends xC {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = af(this.buffer);
  }
  update(t) {
    pm(this), t = f2(t), kd(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = af(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    pm(this), mC(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Fh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    kC(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = af(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      a.setUint32(4 * l, f[l], o);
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
const Qs = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), IC = /* @__PURE__ */ Uint32Array.from([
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
]), ei = /* @__PURE__ */ new Uint32Array(64);
class LC extends $C {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Qs[0] | 0, this.B = Qs[1] | 0, this.C = Qs[2] | 0, this.D = Qs[3] | 0, this.E = Qs[4] | 0, this.F = Qs[5] | 0, this.G = Qs[6] | 0, this.H = Qs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: u } = this;
    return [t, n, r, s, o, i, a, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      ei[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = ei[l - 15], w = ei[l - 2], v = jo(g, 7) ^ jo(g, 18) ^ g >>> 3, x = jo(w, 17) ^ jo(w, 19) ^ w >>> 10;
      ei[l] = x + ei[l - 7] + v + ei[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = jo(a, 6) ^ jo(a, 11) ^ jo(a, 25), w = f + g + AC(a, u, d) + IC[l] + ei[l] | 0, x = (jo(r, 2) ^ jo(r, 13) ^ jo(r, 22)) + EC(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Fh(ei);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Fh(this.buffer);
  }
}
const CC = /* @__PURE__ */ vC(() => new LC()), d0 = CC, TC = "xtrata.xyz/radio/listening-wallet", NC = "Link a temporary listening wallet for pay-per-play; no spending permission", jn = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && fi(e), BC = (e) => ({
  domain: fr({ name: Gt(TC), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(NC),
    main: Gt(e.main),
    listening: Gt(e.listening),
    issued: Fn(e.issued)
  })
}), gm = 1000000n, ds = 1000000n, Fu = 50n, Tn = 3000n, uo = 300n, Ec = 3000n, _C = 50000n, MC = 300n, PC = 200n, Ad = 15000n, Gn = (e) => e + Fu;
function io(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / gm}.${(n % gm).toString().padStart(6, "0")}`;
}
function cf(e, t = uo) {
  return e <= Tn ? 0 : Number((e - Tn) / Gn(t));
}
function lf(e, t = 0n) {
  const n = ds - e - t;
  return n > 0n ? n : 0n;
}
function HC(e, t = uo) {
  return e > ds ? "over" : e < Tn + Gn(t) ? "empty" : e < _C ? "low" : "ok";
}
const h2 = 10000n, f0 = 1000000n, ju = 3000n, OC = (e, t) => `${e}#gift=${t}`, UC = 100, $c = (e, t = uo) => e <= Tn ? 0 : Number((e - Tn) / Gn(t)), ym = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), h0 = "xtrata.xyz/radio/gifts", mm = 40, DC = "Create an Xtrata radio gift player", hu = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), FC = /^[^\u0000-\u001f\u007f<>]+$/u;
function wm(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && FC.test(e) : !n;
}
function p2(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!wm(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!wm(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > mm) throw new Error(`A player holds 1 to ${mm} songs.`);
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
const g2 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return u0(d0(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, jC = (e) => ({
  domain: fr({ name: Gt(h0), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(DC),
    admin: Gt(e.admin),
    player: Gt(e.hash),
    issued: Fn(e.issued)
  })
}), Or = (e) => e.tracks.filter((t) => !t.hidden), RC = (e) => e.tracks.find((t) => t.hidden) ?? null, uf = [300, 500, 1e3], y2 = "xtrata.xyz/music/release", zC = "Release music on Xtrata Music; no spending permission", VC = (e) => ({
  domain: fr({ name: Gt(y2), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: Gt(zC), artist: Gt(e.artist), release: Gt(e.hash), issued: Fn(e.issued) })
}), XC = "Set the price of my release on Xtrata Music; no spending permission", m2 = 100000n, w2 = 1000000000n, GC = (e) => e === 0n || e >= m2 && e <= w2, qC = (e) => ({
  domain: fr({ name: Gt(y2), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: Gt(XC), artist: Gt(e.artist), release: Gt(e.release), price: Fn(BigInt(e.price)), issued: Fn(e.issued) })
}), pu = (e, t) => [
  ...e.legs.map((n) => ({ to: n.to, ustx: BigInt(n.amount), memo: t })),
  ...e.playsTo && e.plays && e.plays !== "0" && e.playsMemo ? [{ to: e.playsTo, ustx: BigInt(e.plays), memo: e.playsMemo }] : []
];
function KC(e, t) {
  return [Qp(pu(e, t).map((n) => fr({ to: Zp(n.to), ustx: Fn(n.ustx), memo: bd(new TextEncoder().encode(n.memo)) })))];
}
function YC(e) {
  const t = (n, r, s) => fr({ to: Zp(n), ustx: Fn(BigInt(r)), memo: bd(new TextEncoder().encode(s)) });
  return [Qp([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const Vr = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, WC = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, JC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", ZC = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", QC = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function eT(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || QC.some((i, a) => {
    var u;
    return ((u = t["core-" + (a + 1)]) == null ? void 0 : u.value) !== JC + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const b2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", df = 3, tT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", nT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", bm = 1, Sm = (e) => 3000n + 1000n * BigInt(e), [jh, S2] = b2.split("."), oo = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Rh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function rT(e) {
  return oo(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function hi(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function x2(e, t = []) {
  const n = await hi(`/v2/contracts/call-read/${jh}/${S2}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: jh, arguments: t.map((r) => "0x" + oo(Cn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Ar(lo(n.result));
}
async function oT() {
  const e = await hi(`/v2/contracts/source/${jh}/${S2}?proof=0`);
  if (typeof e.source != "string" || await rT(e.source) !== ZC) throw Error("Deployed source does not match the tested helper.");
  if (eT(await x2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function v2(e) {
  return e.startsWith("SP") && fi(e) && !e.includes(".");
}
async function sT(e) {
  var r;
  if (!v2(e)) throw Error("Invalid mainnet wallet address.");
  const t = await hi(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await hi(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function iT(e) {
  const t = await hi(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function aT(e, t) {
  var s, o;
  const n = await x2("get-owner", [Uc(e), Uc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !v2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function cT(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Rh(e), signal: AbortSignal.timeout(15e3) });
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
async function lT(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function uT(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = ni(Rh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || ai(Da(ii.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || ai(r.contractAddress) + "." + r.contractName.content !== b2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || oo(Cn(r.functionArgs[0])) !== oo(Cn(Uc(e.core))) || oo(Cn(r.functionArgs[1])) !== oo(Cn(Uc(e.song))) || oo(Cn(r.functionArgs[2])) !== oo(Cn(PL(Rh(e.id)))) || e.amount !== "50" || t.postConditionMode !== wi.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== rc.Equal || o.principal.prefix !== 2 || ai(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || ai(r.contractAddress) + "." + r.contractName.content !== tT || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || oo(Cn(r.functionArgs[0])) !== oo(Cn(Uc(e.song))) || typeof e.liked != "boolean" || oo(Cn(r.functionArgs[1])) !== oo(Cn(ML(e.liked))) || e.amount !== "0" || t.postConditionMode !== wi.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Ar(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const k2 = 100000n, dT = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function fT(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !jn(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= k2).sort(dT);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const zl = 50;
function Ru(e) {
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
async function hT(e, t, n = 4) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${zl}&offset=${i}`, s = Ru(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - zl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= zl ? s : Ru(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const u = fT(a.transfers, e);
      if (u.ok && u.funder) return o > 0 ? { ...u, distinct: Math.max(u.distinct, 2) } : u;
      if (o === 0) return u;
      o = Math.max(0, o - zl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const is = 50, pT = 6, gT = 20, xm = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function vm(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const a = i.token_transfer;
    if (!a || typeof a.recipient_address != "string" || typeof a.amount != "string" || !/^\d+$/.test(a.amount)) return null;
    const u = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(u) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: a.recipient_address, amount: BigInt(a.amount), txId: i.tx_id, blockHeight: u, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function yT(e, t, n) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (u) => {
      s.add(`${u.txId}:${u.txIndex}:${u.transferType ?? ""}`), r.set(`${u.txId}:${u.txIndex}:${u.sender}:${u.amount}`, u);
    }, i = Ru(await t(`/extended/v1/address/${e}/stx_inbound?limit=${is}&offset=0`));
    if (!i || i.total > pT * is) return { ok: !1 };
    i.transfers.forEach(o);
    for (let u = is; u < i.total; u += is) {
      const d = Ru(await t(`/extended/v1/address/${e}/stx_inbound?limit=${is}&offset=${u}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const a = /* @__PURE__ */ new Map();
    if (n) {
      const u = (l) => `/extended/v1/address/${e}/transactions?limit=${is}&offset=${l}`, d = vm(await t(u(0)), e);
      if (!d || d.total > gT * is) return { ok: !1 };
      const f = new Set(d.rows);
      for (const l of d.sent) a.set(l.txId, l);
      for (let l = is; l < d.total; l += is) {
        const g = vm(await t(u(l)), e);
        if (!g || !g.rows.length) return { ok: !1 };
        for (const w of g.rows) f.add(w);
        for (const w of g.sent) a.set(w.txId, w);
      }
      if (f.size !== d.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...a.values()] };
  } catch {
    return { ok: !1 };
  }
}
function mT(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((l) => l && typeof l.sender == "string" && l.sender !== t && /^\d+$/.test(l.amount) && BigInt(l.amount) > 0n).sort(xm).map((l, g) => {
    const w = BigInt(l.amount);
    return r && l.sender === r.sender ? { sender: l.sender, left: w, kind: "gift", to: r.payer, at: g } : jn(l.sender) && w >= k2 ? { sender: l.sender, left: w, kind: "deposit", to: l.sender, at: g } : { sender: l.sender, left: w, kind: "dust", to: null, at: g };
  }), o = s.reduce((l, g) => l + g.left, 0n), i = [...e.outgoing].filter((l) => l && l.recipient !== t && jn(l.recipient) && l.amount > 0n).sort(xm), a = i.reduce((l, g) => l + g.amount, 0n), u = o - n - a;
  if (u < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (l, g) => {
    let w = g;
    for (const v of l) {
      if (w <= 0n) break;
      const x = v.left < w ? v.left : w;
      v.left -= x, w -= x;
    }
    return w;
  };
  for (const l of i) {
    const g = d(s.filter((w) => w.to === l.recipient || !!e.chosen && l.recipient === e.chosen && w.kind === "deposit"), l.amount);
    g > 0n && d(s, g);
  }
  if (d(s, u) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((l, g) => l + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const l of s) {
    if (l.left <= 0n) continue;
    const g = `${l.kind}:${l.to ?? ""}`, w = f.get(g);
    w ? (w.amount += l.left, w.newest = Math.max(w.newest, l.at)) : f.set(g, { to: l.to, kind: l.kind, amount: l.left, newest: l.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((l, g) => l.newest - g.newest),
    hasTopUp: s.some((l) => l.kind === "deposit")
  };
}
function wT(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], a = [], u = o > t;
  return n.forEach((d, f) => {
    if (d.amount <= t) {
      a.push(d);
      return;
    }
    const l = f === n.length - 1 && !u;
    i.push({ to: d.to, kind: "deposit", mode: l ? "all" : "amount", send: d.amount - t });
  }), u ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function km(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const Ia = 1500n, ff = 3000n, hf = 6000n, gu = [100, 250, 500], bT = (e, t) => BigInt(e) * Gn(t), La = ["prepared", "signed", "unknown", "pending"], ST = 30 * 6e4, zu = 6e4, Ca = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, xT = 3e3, Vu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", pf = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function vT(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, u = null, d = null, f = !1, l = !1, g = !1, w = null, v = !1, x = "", I = "", j = 0, H, L = null, D, O = [], U, se = -1 / 0;
  const Q = /* @__PURE__ */ new Set();
  let W = null, b = !1, E = 0, Y = null, R = null, ne = !1, re = null, Se = !1, Ce = null, rt = !1, N = !1, M = !1, le = !1, _e = !1, Be = 0, Je = null, qt = Promise.resolve();
  const Qe = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? uo.toString()), ve = (S) => !!o && !(o.features ?? []).includes(S), Ne = (S, B) => `xtrata.ppp.v1.${S}:${B}`, he = "xtrata.ppp.v1.as-main", de = () => {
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
  }, V = (S) => {
    const B = [S, ...P(S.address).filter((y) => !(y.txid === S.txid && y.kind === S.kind))].slice(0, 200);
    e.store.set(Ne("entries", S.address), JSON.stringify(B));
  }, ge = (S = o == null ? void 0 : o.address) => !!S && e.store.get(Ne("on", S)) !== "0", we = (S) => {
    o != null && o.address && e.store.set(Ne("on", o.address), S ? "1" : "0");
  }, Xe = () => P().filter((S) => La.includes(S.status)), at = () => ft() ? [...Xe(), ...P(gt()).filter((S) => La.includes(S.status))] : Xe(), qe = () => $e(o == null ? void 0 : o.address), $e = (S) => {
    if (!S) return null;
    try {
      return JSON.parse(e.store.get(Ne("deposit", S)) || "null");
    } catch {
      return null;
    }
  }, Ke = (S, B = o == null ? void 0 : o.address) => {
    B && e.store.set(Ne("deposit", B), JSON.stringify(S));
  };
  let Fe = null;
  const It = (S = zu) => {
    const B = e.now();
    Fe = { since: Fe && B < Fe.until ? Fe.since : B, until: Math.max((Fe == null ? void 0 : Fe.until) ?? 0, B + S) };
  }, Mt = () => !!Fe && e.now() < Fe.until && (i === void 0 || i < Tn + Gn(Qe())), xt = () => !!qe() || Mt(), gt = () => ve("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), ft = () => !!(o != null && o.address) && gt() !== o.address, rn = () => ft() ? u && u.for === gt() ? u.value : void 0 : i, nt = () => ve("likeFee") ? PC : MC, _ = (S) => S !== void 0 && S < Tn + nt(), oe = () => Xe().filter((S) => e.now() - S.created > ST && Q.has(S.txid)), Z = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!A() || r === A() && !t.allowed), k = () => Z() && !(o != null && o.linked), C = () => {
    const S = A();
    return !k() && !!S && !!(o != null && o.linked) && o.linked !== S;
  }, q = (S) => Ne("return-to", S), te = (S = o == null ? void 0 : o.address) => {
    if (!S) return;
    const B = e.store.get(q(S));
    return B && jn(B) && B !== S ? B : void 0;
  }, fe = (S = o == null ? void 0 : o.address) => W && W.for === S ? W.res : null;
  function Ae() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const S = te();
    if (S) return { to: S, kind: "chosen" };
    const B = fe();
    if (B != null && B.ok && B.funder) return { to: B.funder, kind: "funder" };
  }
  const ue = (S) => Ne("gift", S);
  function ke() {
    const S = o == null ? void 0 : o.address;
    if (!S) return null;
    if ((re == null ? void 0 : re.for) === S) return re.info;
    try {
      const B = JSON.parse(e.store.get(ue(S)) || "null");
      return B && typeof B.returnTo == "string" && typeof B.treasury == "string" ? B : null;
    } catch {
      return null;
    }
  }
  const Pe = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let pe = null, Le = null, ot = !1;
  const yt = (S) => Ne("award-claim", S), $ = (S) => Ne("award-send", S), G = (S) => {
    try {
      const B = JSON.parse(e.store.get($(S)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  }, ie = (S) => Ne("sent", S), J = (S) => {
    try {
      const B = JSON.parse(e.store.get(ie(S)) || "{}");
      return Object.fromEntries(Object.entries(B && typeof B == "object" ? B : {}).filter(([y, T]) => /^\d+$/.test(y) && T && typeof T.txid == "string" && typeof T.to == "string" && e.now() - Number(T.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, ee = (S) => {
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
    const y = (pe == null ? void 0 : pe.for) === B ? pe : null, T = y == null ? void 0 : y.view.state, z = T === "not-a-player" && ((He = ke()) == null ? void 0 : He.drop) === "players", X = y ? z ? 2e4 : T === "off" || T === "not-a-player" ? 30 * 6e4 : ee(B) || G(B) ? 2e4 : T === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(y && !S && e.now() - y.at < X)) {
      ot = !0;
      try {
        const ye = await e.awardStatus(B);
        if (pe = { for: B, view: ye, at: e.now() }, ye.state === "claimed" && e.store.set(yt(B), ""), ye.state === "claimed" && ye.holds === !1 && e.store.set($(B), ""), ye.state === "ready" && e.awardName && (Le == null ? void 0 : Le.for) !== B)
          try {
            Le = { for: B, name: await e.awardName(B), at: e.now() };
          } catch {
            Le = { for: B, name: void 0, at: e.now() };
          }
      } catch {
        pe = { for: B, view: y && y.view.state !== "off" && y.view.state !== "not-a-player" ? { ...y.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        ot = !1;
      }
    }
  }
  function ce() {
    const S = Pe();
    if (!S || (pe == null ? void 0 : pe.for) !== S) return null;
    const B = pe.view;
    if (B.state === "off" || B.state === "not-a-player") return null;
    const y = B.state === "claimed" ? null : ee(S), T = B.state === "claimed" && B.holds !== !1 ? G(S) : null;
    return { ...B, ...(Le == null ? void 0 : Le.for) === S ? { name: Le.name } : {}, ...y ? { claimTx: y.txid } : {}, ...T ? { sendTx: T.txid } : {} };
  }
  async function be() {
    var z;
    const S = o == null ? void 0 : o.address;
    if (!S || !e.giftInfo || !((z = t == null ? void 0 : t.gifts) != null && z.enabled) || Se) return;
    const B = (re == null ? void 0 : re.for) === S ? re : null, y = B ? B.ok ? B.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (B && e.now() - B.at < y) return;
    Se = !0;
    const T = ke();
    try {
      const X = await e.giftInfo(S);
      re = { for: S, info: X, ok: !0, at: e.now() }, e.store.set(ue(S), JSON.stringify(X));
    } catch {
      re = { for: S, info: T, ok: !1, at: e.now() };
    } finally {
      Se = !1;
    }
  }
  const Ie = (S) => S.reduce((B, y) => La.includes(y.status) ? B + BigInt(y.amount || "0") + BigInt(y.fee || "0") : B, 0n), ht = () => Ie(P());
  function et() {
    if (i === void 0) return 0;
    if (mt()) {
      const B = rn() - Ie(P(gt())) - BigInt(wn.length) * Gn(Qe());
      return B > 0n ? cf(B, Qe()) : 0;
    }
    const S = i - ht() - BigInt(wn.length) * Gn(Qe());
    return S > 0n ? cf(S, Qe()) : 0;
  }
  function mt() {
    if (!ft() || ve("rootPlay") || i === void 0 || i >= Tn + Gn(Qe())) return !1;
    const S = rn();
    return S !== void 0 && S - Ie(P(gt())) >= Tn + Gn(Qe());
  }
  const Bt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ct = "EMPTY — ADD STX TO PLAY";
  function dt() {
    if (!(t != null && t.here)) return null;
    const S = (B, y) => ({ reason: B, text: y });
    switch (Nr()) {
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
        return !ge() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? S("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : M ? et() < 1 ? S("out", ft() ? Bt : Ct) : null : S("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const Kt = () => {
    var S;
    return !!(o != null && o.address) && ft() && !!((S = ke()) != null && S.player);
  };
  function Sn() {
    return Kt() ? { locked: !0, known: !0 } : null;
  }
  const hn = 3 * 6e4, Co = () => !!ke() && !!e.history && !(o != null && o.linked);
  async function Dr() {
    const S = o.address, B = ke(), { balance: y, nonce: T } = await e.chain.account(S), z = await e.history(S, !0);
    if (!z.ok) return null;
    const X = te(), He = mT({ self: S, balance: y, inbound: z.inbound, outgoing: z.outgoing, gift: { sender: B.treasury, payer: B.returnTo }, ...X ? { chosen: X } : {} });
    if (!He.ok) return null;
    const ye = He.parts.filter((wt) => wt.kind === "deposit"), We = X && ye.length ? [...He.parts.filter((wt) => wt.kind !== "deposit"), { to: X, kind: "deposit", amount: ye.reduce((wt, bt) => wt + bt.amount, 0n), newest: Math.max(...ye.map((wt) => wt.newest)) }].sort((wt, bt) => wt.newest - bt.newest) : He.parts, Ze = wT(We, Ec);
    return { balance: y, nonce: T, parts: We, steps: Ze.steps, tooSmall: Ze.tooSmall.length };
  }
  const pa = () => rt ? { state: "unavailable" } : !Ce || e.now() - Ce.at > hn || i !== void 0 && i !== Ce.balance ? { state: "none" } : Ce.plan;
  function Nr() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const S = A();
    if (!k()) {
      if (!S) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : C() ? "wrong-wallet" : o.state === "known" ? "locked" : !k() && o.linked !== S ? "link" : i === void 0 ? "loading" : i > ds && !o.backedUp ? "over" : i < Tn + Gn(Qe()) ? mt() ? "ready" : "fund" : "ready" : "loading";
  }
  const ga = () => {
    var S, B, y, T, z;
    return {
      step: Nr(),
      busy: d,
      message: x,
      error: I,
      notice: To(),
      gate: t,
      main: A(),
      mainConnected: !!e.main(),
      standIn: de(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: ce(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((X) => X === "over" && (o != null && o.backedUp) ? "ok" : X)(HC(i, Qe())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > ds && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : cf(i, Qe()),
      allowance: i === void 0 ? ds : lf(i, BigInt(((S = qe()) == null ? void 0 : S.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: ge(),
      entries: P(),
      depositTxid: ((B = qe()) == null ? void 0 : B.txid) ?? H,
      depositPending: xt(),
      arrival: xt() ? { since: ((y = qe()) == null ? void 0 : y.at) ?? (Fe == null ? void 0 : Fe.since) ?? e.now(), graceMs: zu } : null,
      walletOutdated: ve("like"),
      canAnother: !!o && !ve("another"),
      canForget: !!o && !ve("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (re == null ? void 0 : re.for) === o.address && re.ok ? !!re.info : null,
      linkedListening: U && U === A() ? O.map((X) => X.listening) : [],
      serverLinked: !!L && D === `${A()}:${o == null ? void 0 : o.address}`,
      stuck: oe().length,
      armed: le,
      queued: wn.length,
      solo: k(),
      returnTo: (T = Ae()) == null ? void 0 : T.to,
      returnToKind: (z = Ae()) == null ? void 0 : z.kind,
      funderState: (() => {
        const X = fe();
        return X ? X.ok ? X.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const X = fe();
        return !!X && X.ok && X.distinct > 1;
      })(),
      walletCannotSolo: k() && ve("standalone"),
      walletCannotMulti: ve("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((X) => X !== A() && X !== (o == null ? void 0 : o.linked)),
      creditedTo: k() && (o != null && o.address) && (Y == null ? void 0 : Y.for) === o.address && Y.main ? Y.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(Ne("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (R == null ? void 0 : R.for) === o.address && R.unused,
      gift: (() => {
        const X = ke();
        return X ? { player: X.player, from: X.from, source: X.source, amount: X.amount, ...X.drop !== void 0 ? { drop: X.drop } : {} } : null;
      })(),
      giftPlays: ke() ? et() : 0,
      albumFromMain: mt(),
      playCost: Gn(Qe()),
      giftStop: dt(),
      albumLock: Sn(),
      returnPlan: pa(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: ve("slots"),
      likeFunds: (() => {
        var ye;
        const X = gt();
        if (!X || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const He = rn();
        return { address: X, balance: He, low: _(He), album: ft(), pending: !!$e(X), txid: (ye = $e(X)) == null ? void 0 : ye.txid, main: A() };
      })()
    };
  }, To = () => j ? j < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Rt = (S, B = "") => {
    x = S, I = B, e.changed();
  };
  async function xn(S, B) {
    if (!d) {
      d = S, I = "", e.changed();
      try {
        await B();
      } catch (y) {
        const T = y instanceof Error ? y.message : String(y);
        I = /Cancelled in the listening wallet/.test(T) ? "" : T, I || (x = "Not now. Nothing was signed.", _e = !0);
      } finally {
        d = null, await _r(!0);
      }
    }
  }
  const ya = () => !!(t != null && t.enabled) && t.here && (k() || !!A() && t.allowed), ma = () => ya() && !C(), No = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", eo = () => {
    if (C()) throw new Error(No());
  };
  async function vn() {
    if (!ya()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const qn = (S) => {
    const B = A();
    return S.request("listening.status", B ? { main: B } : void 0);
  };
  async function Br(S = !1) {
    o != null && o.address && (!S && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await F(S)));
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
    if ((U !== S || e.now() - se >= 6e4) && (O = await e.links(S), U = S, se = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === S) return;
    const B = `${S}:${o.address}`;
    D === B && L || (L = O.find((y) => y.listening === o.address) ?? null, D = B);
  }
  async function Vn() {
    const S = o == null ? void 0 : o.address;
    if (!k() || !S || o != null && o.linked || !e.funder || b || !i || i <= 0n) return;
    const B = fe(S);
    if (B != null && B.ok && B.funder) return;
    const y = B != null && B.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, E - 1), 30 * 6e4);
    if (!(W && W.for === S && e.now() - W.at < y)) {
      b = !0;
      try {
        W = { for: S, res: await e.funder(S), at: e.now() };
      } catch {
        W = { for: S, res: { ok: !1 }, at: e.now() };
      } finally {
        b = !1;
      }
      E = W.res.ok ? 0 : E + 1;
    }
  }
  async function xi() {
    const S = o == null ? void 0 : o.address;
    if (!(!k() || !S || o != null && o.linked || !e.mainOf || ne) && !(Y && Y.for === S && (Y.ok || e.now() - Y.at < 6e4))) {
      ne = !0;
      try {
        Y = { for: S, main: await e.mainOf(S), ok: !0, at: e.now() };
      } catch {
        Y = { for: S, main: null, ok: !1, at: e.now() };
      } finally {
        ne = !1;
      }
    }
  }
  async function wa() {
    const S = o == null ? void 0 : o.address;
    if (!(!S || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (R == null ? void 0 : R.for) === S) && e.store.get(Ne("created", S)) !== "1")
      try {
        R = { for: S, unused: await e.chain.confirmedNonce(S) === 0n };
      } catch {
      }
  }
  async function bs() {
    var z;
    const S = o == null ? void 0 : o.address;
    if (!S) return !1;
    let B, y = !1;
    const T = /* @__PURE__ */ new Map();
    for (const X of at())
      try {
        const He = await e.chain.transaction(X.txid);
        if (!He) {
          if (Q.add(X.txid), e.now() - X.created > 15 * 6e4 && !T.has(X.address) && T.set(X.address, await e.chain.confirmedNonce(X.address)), B = T.get(X.address), B !== void 0 && B > BigInt(X.nonce)) {
            V({ ...X, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((X.status === "unknown" || X.status === "signed") && X.raw)
            try {
              await e.chain.broadcast(X.raw, X.txid), V({ ...X, status: "pending" });
            } catch (We) {
              Ca(We) && V({ ...X, status: "failed", note: We.message, raw: void 0 });
            }
          continue;
        }
        Q.delete(X.txid);
        const ye = String(He.tx_status);
        if (ye === "success" && He.canonical !== !1 && He.is_unanchored === !1) {
          if (V({ ...X, status: "confirmed", confirmedAt: e.now(), actualFee: String(He.fee_rate ?? X.fee), raw: void 0 }), y = !0, X.kind === "like" && (v = !0, X.status !== "confirmed" && typeof X.liked == "boolean"))
            try {
              (z = e.likeConfirmed) == null || z.call(e, X.song, X.liked);
            } catch {
            }
        } else ye.startsWith("abort_") || ye.startsWith("dropped_") ? V({ ...X, status: "failed", note: ye, raw: void 0 }) : X.status !== "pending" && V({ ...X, status: "pending" });
      } catch {
      }
    for (const X of ft() ? [S, gt()] : [S]) {
      const He = $e(X);
      if (He)
        try {
          const ye = await e.chain.transaction(He.txid), We = String((ye == null ? void 0 : ye.tx_status) ?? "");
          (We === "success" && ye.is_unanchored === !1 || We.startsWith("abort_") || We.startsWith("dropped_") || !ye && e.now() - He.at > 2 * 36e5) && (Ke(null, X), We === "success" && It(2e4), a = -1 / 0, u = null, /on its way/i.test(x) && (x = ""));
        } catch {
        }
    }
    return y;
  }
  async function _r(S = !1) {
    var B;
    try {
      const y = A();
      if ((S || !t || r !== y || e.now() - n > 3e5) && (t = await e.config(y), n = e.now(), r = y), !t.enabled || !t.here || !k() && (!y || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), le && ki(), e.changed();
        return;
      }
      await vn(), o = await qn(s), C() && o.state === "unlocked" && (Bn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await qn(s)), y && t.allowed && await vt(y), (o == null ? void 0 : o.state) !== "unlocked" && Qo.clear(), await Ss().catch(() => {
      }), await Br(S), await Vn(), await xi(), await wa(), await be(), await Ee(), await bs() && await Br(!0), await F(), await mc(), j = 0;
    } catch {
      j++;
    }
    if (Nr() === "locked" ? es() : le && ki(), v) {
      v = !1;
      try {
        (B = e.likesChanged) == null || B.call(e);
      } catch {
      }
    }
    e.changed(), wn.length && !po && yo();
  }
  const Bo = (S) => Ne("backup-sent", S), Qo = /* @__PURE__ */ new Map(), vi = 10 * 6e4;
  async function Ss() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || ve("backupProof") || !s) return;
    const S = o.root ?? o.address;
    if (S) {
      if (o.backedUp) {
        if (e.store.get(Bo(S)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(Bo(S), "1");
        return;
      }
      if (!(e.now() - (Qo.get(S) ?? -1 / 0) < vi)) {
        Qo.set(S, e.now());
        try {
          const B = await e.backups.get(S);
          if (!B) return;
          await s.request("listening.restoreBackup", B), o = await qn(s), o.backedUp && (e.store.set(Bo(S), "1"), x = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (B) {
          throw Qo.delete(S), B;
        }
      }
    }
  }
  async function yc(S) {
    const B = o == null ? void 0 : o.root;
    if (!B || o != null && o.slot || !(o != null && o.address) || ve("slots")) return;
    const y = Number(e.store.get(Ne("slot", B)));
    if (!(!Number.isSafeInteger(y) || y < 1))
      try {
        const { balance: T } = await e.chain.account(o.address);
        if (T >= Tn + Gn(Qe())) return;
        await S.request("listening.openSlot", { slot: y }), o = await qn(S), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function _o(S, B) {
    var X;
    eo();
    const y = !(o != null && o.address) || ge(o.address), T = o != null && o.linked ? (X = e.nameOf) == null ? void 0 : X.call(e, o.linked) : void 0;
    await S.request("listening.unlock", { mode: "unlock", terms: y ? kt() : void 0, anyPasskey: B, ...A() ? { main: A() } : {}, ...T ? { label: T } : {} }), o = await qn(S), y && (ge(o.address) ? await to() : await S.request("listening.stop")), await yc(S), Rt(y ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const z = w;
    w = null, z && e.now() - z.at < 12e4 && setTimeout(() => void _r(!0).then(() => Qn(z)), 0);
  }
  function es() {
    le || d || _e || Be >= 3 || !s || !(o != null && o.address) || (le = !0, qt = (async () => {
      try {
        await _o(s, !1), Be = 0;
      } catch (S) {
        const B = S instanceof Error ? S.message : String(S);
        /Cancelled in the listening wallet/.test(B) ? Je || (_e = !0, Rt("Not now. Nothing was signed.")) : /did not answer/.test(B) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Be++, I = B);
      } finally {
        le = !1;
        const S = Je;
        Je = null, S ? await S() : await _r(!0);
      }
    })());
  }
  async function ki(S) {
    le && (Je = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await qt), S && await S(), e.changed();
  }
  const kt = () => ({
    fee: Qe().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: ds.toString(),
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
    const X = await s.request("listening.prepareReturn", {
      mode: S.mode,
      balance: T.toString(),
      nonce: z.toString(),
      fee: Ec.toString(),
      ...S.amount !== void 0 ? { amount: S.amount.toString() } : {},
      ...S.linked ? {} : { destination: S.to }
    });
    if (X.recipient !== S.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const He = S.mode === "amount" ? S.amount : S.mode === "all" ? T - Ec : T - ds - Ec, ye = ni(X.raw);
    if (Ar(ye.payload.recipient).value !== S.to || String(ye.payload.amount) !== X.amount || He !== void 0 && X.amount !== He.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const We = {
      id: pf(),
      address: y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: X.recipient,
      amount: X.amount,
      fee: X.fee,
      nonce: z.toString(),
      created: e.now(),
      status: "signed",
      raw: X.raw,
      txid: X.txid
    };
    e.validate(We), V(We);
    try {
      await e.chain.broadcast(X.raw, X.txid), V({ ...We, status: "pending" });
    } catch (Ze) {
      throw V({ ...We, status: "unknown", note: Ze.message }), Ze;
    }
    return X;
  }
  const fo = Ad, Fr = Ec;
  async function ho(S, B, y) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (ve("slots") || ve("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const T = o.slot ?? 0;
    if (S === B || ![S, B].includes(T) || ![S, B].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const z = o.root ?? o.address, X = S === 0 ? z : o.address, He = B === 0 ? z : o.address, { balance: ye, nonce: We } = await e.chain.account(X);
    if (ye < y + Fr + Tn) throw new Error(S === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const Ze = await s.request("listening.signMove", { from: S, to: B, amount: y.toString(), fee: Fr.toString(), nonce: We.toString(), balance: ye.toString() }), wt = ni(Ze.raw);
    if (Ze.from !== X || Ze.to !== He || Ze.amount !== y.toString() || Ar(wt.payload.recipient).value !== He || String(wt.payload.amount) !== y.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const bt = {
      id: pf(),
      address: X,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: He,
      amount: Ze.amount,
      fee: Ze.fee,
      nonce: We.toString(),
      created: e.now(),
      status: "signed",
      raw: Ze.raw,
      txid: Ze.txid
    };
    e.validate(bt), V(bt);
    try {
      await e.chain.broadcast(Ze.raw, Ze.txid), V({ ...bt, status: "pending" });
    } catch ($n) {
      throw V({ ...bt, status: "unknown", note: $n.message }), $n;
    }
    return Ke({ txid: Ze.txid, amount: Ze.amount, at: e.now() }, He), He === z && z !== o.address ? u = null : a = -1 / 0, Ze;
  }
  let hr = !1;
  const ts = /* @__PURE__ */ new Map(), vs = (S) => Ne("float", S);
  async function mc() {
    if (hr || (o == null ? void 0 : o.state) !== "unlocked" || !ft() || ve("move") || ve("rootLike") || !o.address) return;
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
    if ($e(gt()) || ns() || at().length || i < fo * 4n + Tn + Fr) return;
    const T = ts.get(S);
    if (!(T && (T.n >= 3 || e.now() - T.at < 5 * 6e4))) {
      hr = !0, ts.set(S, { n: ((T == null ? void 0 : T.n) ?? 0) + 1, at: e.now() });
      try {
        await ho(o.slot ?? 0, 0, fo), e.store.set(vs(S), "1");
      } catch (z) {
        console.warn("[radio] likes float not sent yet", z);
      } finally {
        hr = !1;
      }
    }
  }
  async function wc(S) {
    if (Xe().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (ve("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const B = await Dr().catch(() => null);
    if (!B)
      throw Ce = null, rt = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    rt = !1, i = B.balance;
    const y = { balance: B.balance, nonce: B.nonce };
    if (S === "excess") {
      const ye = km(B.parts) ?? te();
      if (!ye) throw new Error("Choose where to send the excess first.");
      await xs({ mode: "excess", to: ye, linked: !1 }, y), Ce = null, Rt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const T = B.steps;
    if (!T.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Ce && Ce.balance === B.balance && e.now() - Ce.at <= hn && Ce.steps.length === T.length && Ce.steps.every((ye, We) => ye.to === T[We].to && ye.mode === T[We].mode && ye.send === T[We].send))) {
      Ce = {
        at: e.now(),
        balance: B.balance,
        steps: T,
        parts: B.parts,
        plan: { state: "ready", steps: T.map((ye) => ({ to: ye.to, kind: ye.kind, send: ye.send.toString() })), kept: B.tooSmall, excess: km(B.parts) }
      }, Rt(T.length > 1 ? `This goes back in ${T.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const X = T[0], He = X.to ?? te();
    if (!He) throw new Error("Choose where to send the rest first.");
    if (X.mode === "amount" && ve("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await xs({ mode: X.mode, to: He, linked: !1, ...X.mode === "amount" ? { amount: X.send } : {} }, y), Ce = null, T.length === 1 ? (we(!1), Rt("Returned ✓ Paying is off.")) : Rt(`Returned ✓ ${T.length - 1} more ${T.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function ir() {
    if (!(o != null && o.unproven)) return;
    const S = await vn();
    await S.request("listening.prove"), o = await qn(S);
  }
  const vr = {
    forceRefresh: () => _r(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (S) => {
      if (!e.main() && !(S !== null && !jn(S))) {
        if (S === de()) return _r(!0);
        e.store.set(he, S ?? ""), I = "", x = "", i = void 0, a = -1 / 0, u = null, await _r(!0);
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
      Bn(), await S.request("listening.forget"), i = void 0, o = await qn(S), we(!1), Rt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (S) => xn("Waiting for your passkey…", async () => {
      const B = await vn(), y = !!(S != null && S.another) && !e.main() && !ve("another");
      y && (o == null ? void 0 : o.state) === "unlocked" && await B.request("listening.lock"), await B.request("listening.unlock", { mode: "create", terms: kt(), ...e.main() ? { main: e.main() } : {}, ...S != null && S.quick && !e.main() ? { quick: !0 } : {}, ...y ? { another: !0 } : {} }), o = await qn(B), o.address && e.store.set(Ne("created", o.address), "1"), we(!0), Rt(k() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await to();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Ei = e.now() + Ai;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (S) => {
      S ? It() : Fe = null, e.changed();
    },
    giftSent: (S, B) => {
      !(o != null && o.address) || qe() || (Ke({ txid: S, amount: B.toString(), at: e.now() }), a = -1 / 0, re = null, pe && (pe = { ...pe, at: -1 / 0 }), Rt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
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
      Ke({ txid: y, amount: T.toString(), at: e.now() }, B), re = null, await vr.openAlbum(S), Rt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (S) => xn("Opening…", async () => {
      if (eo(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ve("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || l || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === S) return;
      Bn(), await s.request("listening.openSlot", { slot: S }), o = await qn(s), i = void 0, a = -1 / 0, Ce = null, rt = !1;
      const B = o.root;
      B && S > 0 && e.store.set(Ne("slot", B), String(S)), Rt(S === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (S = !1) => {
      const B = () => xn("Waiting for your passkey…", async () => _o(await vn(), S));
      return le ? S ? ve("cancel") ? (Rt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : ki(async () => {
        (Nr() === "locked" || Nr() === "intro") && await B();
      }) : qt : B();
    },
    link: () => xn("Sign in your wallet…", async () => {
      eo();
      const S = e.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const B = (await e.links(S)).find((y) => y.listening === o.address);
      if (B)
        await s.request("listening.link", { main: S, issued: B.issued, mainSignature: B.mainSignature });
      else {
        const y = { main: S, listening: o.address, issued: e.now() }, T = await e.signWithMain(S, BC(y)), z = await s.request("listening.link", { main: S, issued: y.issued, mainSignature: T });
        await e.saveLink({ ...y, mainSignature: T, listeningSignature: z.listeningSignature }), se = -1 / 0;
      }
      Rt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await xn("One more passkey check…", ir), !(o != null && o.unproven)) : !0,
    deposit: () => xn("Approve the deposit in your wallet…", async () => {
      eo(), await ir();
      const S = e.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (qe()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Mt()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Br(!0);
      const B = lf(i ?? 0n);
      if (B <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      H = await e.deposit(S, o.address, B), H && Ke({ txid: H, amount: B.toString(), at: e.now() }), Rt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => xn("Approve the top-up in your wallet…", async () => {
      eo(), await ir();
      const S = e.main(), B = gt();
      if (!S || !B) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if ($e(B)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const y = await e.chain.balance(B);
      ft() ? u = { for: B, value: y, at: e.now() } : (i = y, a = e.now());
      const T = lf(y);
      if (T <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const z = await e.deposit(S, B, T);
      z && Ke({ txid: z, amount: T.toString(), at: e.now() }, B), Rt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (S) => xn("Adding plays…", async () => {
      if (eo(), !ft()) throw new Error("Open the album you want to add plays to first.");
      if (!gu.includes(S)) throw new Error("Choose one of the amounts offered.");
      const B = bT(S, Qe());
      if (f || l || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (at().length || qe()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await ho(0, o.slot ?? 0, B), Rt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => xn("Confirm in the listening wallet…", async () => {
      if (!ma()) throw new Error("Connect your wallet first.");
      await to(), await s.request("listening.approveSession", kt()), we(!0), Rt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => xn("Clearing…", async () => {
      for (const S of oe())
        await e.chain.transaction(S.txid) || V({ ...S, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Rt("Cleared ✓");
    }),
    switchOff: () => xn("Switching off…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.stop")), we(!1), Rt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => xn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const S = await vn(), B = await S.request("listening.backup");
      o = await qn(S);
      const y = o.root ?? o.address;
      B != null && B.proof && y && e.backups && await e.backups.save(B.proof).then(() => e.store.set(Bo(y), "1"), () => {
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
      var z, X;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ve("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (y.plays && y.plays !== "0" && ve("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const T = B ?? {};
      if (((z = T.notes) != null && z.liner || (X = T.songNotes) != null && X.length || T.humanMade) && ve("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", I = "", e.changed();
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
      d = "Confirm in the listening wallet…", I = "", e.changed();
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
      d = "Confirm in the listening wallet…", I = "", e.changed();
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
      d = "Confirm in the listening wallet…", I = "", e.changed();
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
      Le = null, await Ee(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var We, Ze, wt, bt;
      const B = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (ve("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (ee(B)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || l || g || at().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await to();
      const y = await e.awardNote(B, S), { balance: T, nonce: z } = await e.chain.account(B);
      if (T < Ia) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const He = await (await vn()).request("listening.signAward", {
        cls: y.cls,
        number: y.number,
        plays: y.plays,
        record: y.record,
        signature: y.signature,
        fee: Ia.toString(),
        nonce: z.toString(),
        balance: T.toString()
      }), ye = ni(He.raw);
      if (He.hero !== B || He.number !== y.number || ((Ze = (We = ye.payload) == null ? void 0 : We.functionName) == null ? void 0 : Ze.content) !== "claim" || ((bt = (wt = ye.payload) == null ? void 0 : wt.contractName) == null ? void 0 : bt.content) !== nT.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(He.raw, He.txid), e.store.set(yt(B), JSON.stringify({ txid: He.txid, at: e.now() })), a = -1 / 0, pe && (pe = { ...pe, at: -1 / 0 }), Rt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var Ze, wt, bt;
      const B = Pe(), y = ce();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if ((y == null ? void 0 : y.state) !== "claimed" || y.inscription === void 0) throw new Error("There is no record to send yet.");
      if (y.holds === !1) throw new Error("This record has already been sent.");
      if (y.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (G(B)) throw new Error("Your record is already on its way.");
      const T = S.trim();
      if (!jn(T)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (T === B) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ve("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || l || g || at().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await to();
      const { balance: z, nonce: X } = await e.chain.account(B);
      if (z < Ia) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const ye = await (await vn()).request("listening.signSendRecord", { inscription: y.inscription, recipient: T, fee: Ia.toString(), nonce: X.toString(), balance: z.toString() }), We = ni(ye.raw);
      if (ye.from !== B || ye.recipient !== T || ye.inscription !== y.inscription || ((wt = (Ze = We.payload) == null ? void 0 : Ze.functionName) == null ? void 0 : wt.content) !== "transfer" || Ar((bt = We.payload.functionArgs) == null ? void 0 : bt[2]).value !== T)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(ye.raw, ye.txid), e.store.set($(B), JSON.stringify({ txid: ye.txid, at: e.now() })), a = -1 / 0, pe && (pe = { ...pe, at: -1 / 0 }), Rt("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (S, B) => xn("Confirm in the listening wallet…", async () => {
      var wt, bt, $n, Kn;
      const y = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(S) || S < 0) throw new Error("That cannot be sent.");
      if (J(y)[String(S)]) throw new Error("That is already on its way.");
      const T = String(B ?? "").trim();
      if (!jn(T)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (T === y) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ve("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (f || l || g || at().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await to();
      const { balance: z, nonce: X } = await e.chain.account(y);
      if (z < Ia) throw new Error("Your player needs a little STX for the network fee.");
      const ye = await (await vn()).request("listening.signSendRecord", { inscription: S, recipient: T, fee: Ia.toString(), nonce: X.toString(), balance: z.toString() }), We = ni(ye.raw);
      if (ye.from !== y || ye.recipient !== T || ye.inscription !== S || ((bt = (wt = We.payload) == null ? void 0 : wt.functionName) == null ? void 0 : bt.content) !== "transfer" || Ar(($n = We.payload.functionArgs) == null ? void 0 : $n[0]).value !== String(S) || Ar((Kn = We.payload.functionArgs) == null ? void 0 : Kn[2]).value !== T)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(ye.raw, ye.txid), e.store.set(ie(y), JSON.stringify({ ...J(y), [String(S)]: { txid: ye.txid, at: e.now(), to: T } }));
      const Ze = ce();
      (Ze == null ? void 0 : Ze.state) === "claimed" && Ze.inscription === S && (e.store.set($(y), JSON.stringify({ txid: ye.txid, at: e.now() })), pe && (pe = { ...pe, at: -1 / 0 })), a = -1 / 0, Rt(`#${S} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (S, B) => {
      var X, He;
      const y = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first (under You).");
      if (ve("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      if (f || l || g || at().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      if (S.shares && ve("perSong")) throw new Error("The listening wallet box needs an update before your player can buy this album. Try again shortly, or pay from a Stacks wallet.");
      const T = BigInt(S.amount), z = S.shares ? Sm(pu(S.shares, S.memo).length) : S.split ? hf : ff;
      d = "Confirm in the listening wallet…", I = "", e.changed();
      try {
        await to();
        const { balance: ye, nonce: We } = await e.chain.account(y);
        if (ye < T + z) {
          const ar = (Mo) => io(Mo).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${ar(ye)} STX: this costs ${ar(T)} STX plus a ${ar(z)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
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
          balance: ye.toString()
        }), bt = ni(wt.raw), $n = wt.from === y && wt.to === S.to && wt.amount === S.amount, Kn = (ar) => {
          var Mo, Sa, wo;
          return ((Sa = (Mo = bt.payload) == null ? void 0 : Mo.functionName) == null ? void 0 : Sa.content) === "send-many" && `${ai(bt.payload.contractAddress)}.${(wo = bt.payload.contractName) == null ? void 0 : wo.content}` === ar;
        }, mo = () => {
          try {
            const ar = Ar(bt.payload.functionArgs[0]).value, Mo = pu(S.shares, S.memo), Sa = (wo) => new TextDecoder().decode(Uint8Array.from((wo.replace(/^0x/, "").match(/../g) ?? []).map((As) => parseInt(As, 16))));
            return ar.length === Mo.length && Mo.every((wo, As) => ar[As].value.to.value === wo.to && String(ar[As].value.ustx.value) === wo.ustx.toString() && Sa(String(ar[As].value.memo.value)) === wo.memo);
          } catch {
            return !1;
          }
        }, Ii = S.shares ? Kn(S.shares.contract) && mo() : S.split ? Kn(S.split.contract) : Ar((X = bt.payload) == null ? void 0 : X.recipient).value === S.to && String((He = bt.payload) == null ? void 0 : He.amount) === S.amount;
        if (!$n || !Ii) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(wt.raw, wt.txid), a = -1 / 0, wt.txid;
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => rn(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!Pe() && !ve("payFromPlayer"),
    /** The network fee for paying an order from the player: plain, split (plays included), or per song (more parts). */
    purchaseFee: (S) => typeof S == "boolean" ? S ? hf : ff : S.shares ? Sm(pu(S.shares, S.memo ?? "").length) : S.split ? hf : ff,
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
      var X;
      const T = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !T) throw new Error("Unlock your player first.");
      if (ve("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const z = String(B ?? "").trim();
      if (!jn(z)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (z === T) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", I = "", e.changed();
      try {
        const ye = await (await vn()).request("listening.signGive", { release: S, to: z, ...y });
        if (((X = ye == null ? void 0 : ye.request) == null ? void 0 : X.release) !== S || ye.request.to !== z || ye.request.from !== T) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return ye;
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
      if (!ma()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (Co()) return wc(S);
      const B = Ae();
      if (!B) throw new Error(k() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (B.kind !== "linked" && ve("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Xe().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await xs({ mode: S, to: B.to, linked: B.kind === "linked" }), S === "all" && we(!1), Rt(S === "all" ? B.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, wn = [], pr = 10, Ai = 30 * 6e4;
  let po = !1, Ei = 0;
  const go = (S) => e.now() < Ei && (S === "intro" || S === "locked" || S === "link" || S === "fund" && xt()), ns = () => f || !!d || l || g, Bn = () => {
    wn.length && (wn.length = 0, e.changed());
  };
  async function $i(S) {
    if (!wn.some((B) => B.id === S.id) && !P().some((B) => B.id === S.id) && (wn.push({ ...S, at: e.now() }), wn.length > pr && wn.shift()), ns() || Xe().length) {
      const B = wn.length;
      x = `Queued ${B === 1 ? "this song" : B + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await yo();
  }
  async function yo() {
    if (!po) {
      po = !0;
      try {
        for (; wn.length; ) {
          for (; wn.length && e.now() - wn[0].at > Ai; ) wn.shift();
          if (!wn.length || ns() || await ba(wn[0]) === "wait") return;
          wn.shift();
        }
      } finally {
        po = !1, e.changed();
      }
    }
  }
  async function ba(S) {
    var B;
    f = !0;
    try {
      await _r();
      const y = Nr();
      if (y === "loading" || go(y)) return "wait";
      if (y !== "ready" || !ge() || !(o != null && o.session) || o.session.playsLeft < 1 || !M) return "done";
      const T = mt();
      if (T ? P(gt()).some((bt) => La.includes(bt.status)) : Xe().length) return "wait";
      N || (await e.chain.verify(), N = !0);
      const z = T ? gt() : o.address, { balance: X, nonce: He } = await e.chain.account(z);
      T ? u = { for: z, value: X, at: e.now() } : (i = X, a = e.now());
      const ye = await e.chain.owner(df, S.song);
      if (ye === z || ye === o.address || ye === A()) return "done";
      const We = await s.request("listening.signPlay", {
        core: df,
        song: S.song,
        receipt: S.id,
        fee: Qe().toString(),
        nonce: He.toString(),
        balance: X.toString(),
        ...T ? { from: "root" } : {}
      }), Ze = {
        id: S.id,
        address: z,
        kind: "play",
        core: df,
        song: S.song,
        recipient: ye,
        amount: "50",
        fee: Qe().toString(),
        nonce: He.toString(),
        created: e.now(),
        status: "signed",
        raw: We.raw,
        txid: We.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      e.validate(Ze), V(Ze);
      const wt = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`;
      try {
        await e.chain.broadcast(We.raw, We.txid), V({ ...Ze, status: "pending" }), x = `♪ Paid ${wt}${T ? " from your main credits" : ""}`, I = "";
      } catch (bt) {
        V({ ...Ze, status: Ca(bt) ? "failed" : "unknown", note: bt.message, ...Ca(bt) ? { raw: void 0 } : {} }), I = bt.message;
      }
      return o = await qn(s), "done";
    } catch (y) {
      const T = y instanceof Error ? y.message : "payment unavailable";
      return (B = ke()) != null && B.player ? (x = "Payment is taking a moment: " + T, "wait") : (x = "This song played free: " + T, "done");
    } finally {
      f = !1, e.changed();
    }
  }
  function ks(S) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Nr()) || ve("like") ? !1 : (Qn(S), !0);
  }
  async function Qn(S) {
    const B = S.title ? `“${S.title}”` : `song #${S.song}`, y = (Kn) => {
      var mo;
      I = Kn, x = "";
      try {
        (mo = e.likeFailed) == null || mo.call(e, S.song);
      } catch {
      }
      e.changed();
    }, T = ft(), z = Nr(), X = A(), He = T && (z === "fund" || z === "over") ? "ready" : z, ye = k() ? gt() : X;
    if (He === "locked") {
      w = { ...S, at: e.now() }, Rt(`Unlock to like ${B}. It sends straight after.`);
      return;
    }
    if (He === "wrong-wallet") return y(No());
    if (He === "link") return y("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (k() && ve("standalone")) return y("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (He === "fund") return y("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (He === "over") return y("Return the excess first: the listening wallet holds more than 1 STX.");
    if (T) {
      await F(!0);
      const Kn = rn();
      if (_(Kn))
        return e.changed(), y(Vu);
    }
    if (He !== "ready" || !ye) return y("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return y("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!M) return y("Pay-per-play is running in another tab. Like from that tab.");
    const We = P(gt()).find((Kn) => Kn.kind === "like" && Kn.song === S.song);
    if (We && La.includes(We.status))
      return y(`Your last like for ${B} is still on its way. It can change again once it confirms.`);
    if (l) return y("One like at a time: your last one is still being sent.");
    if ((We == null ? void 0 : We.status) === "confirmed" && e.now() - (We.confirmedAt ?? 0) < xT)
      return y(`Your like for ${B} has only just confirmed. Try again in a moment.`);
    let Ze;
    g = !0;
    try {
      Ze = e.likeState ? (await e.likeState(ye, S.song)).by : S.likedBy ?? [];
    } catch {
      Ze = S.likedBy;
    } finally {
      g = !1;
    }
    if (!Ze) return y(`Could not check ${B} right now. Try the heart again.`);
    const wt = gt(), $n = ((We == null ? void 0 : We.status) === "confirmed" && typeof We.liked == "boolean" && e.now() - (We.confirmedAt ?? We.created) < 5 * 6e4 ? We.liked : void 0) ?? Ze.includes(wt);
    if (!$n && Ze.some((Kn) => Kn !== wt)) return y(k() ? `${B} was liked from another wallet of yours. Unlike it there.` : `${B} was liked from your main wallet${Ze.includes(X) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await rs({ song: S.song, liked: !$n, title: S.title, artist: S.artist });
  }
  async function rs(S) {
    var T, z, X;
    if (l) {
      Rt("Still sending your last like. Try again in a moment.");
      return;
    }
    l = !0;
    const B = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`, y = e.wait ?? ((He) => new Promise((ye) => setTimeout(ye, He)));
    try {
      Rt(`${S.liked ? "Liking" : "Unliking"} ${B}…`);
      const He = e.now() + 12e4;
      for (; f || (ft() ? P(gt()).some(($n) => La.includes($n.status)) : Xe().length); ) {
        if (e.now() > He) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await y(5e3), await _r(!0);
      }
      if (!ft() && Nr() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const ye = gt(), { balance: We, nonce: Ze } = await e.chain.account(ye);
      if (ft() ? u = { for: ye, value: We, at: e.now() } : (i = We, a = e.now()), _(We)) throw new Error(Vu);
      const wt = await s.request("listening.signLike", {
        song: S.song,
        liked: S.liked,
        fee: nt().toString(),
        nonce: Ze.toString(),
        balance: We.toString()
      }), bt = {
        id: pf(),
        address: ye,
        kind: "like",
        core: 0,
        song: S.song,
        liked: S.liked,
        recipient: "",
        amount: "0",
        fee: nt().toString(),
        nonce: Ze.toString(),
        created: e.now(),
        status: "signed",
        raw: wt.raw,
        txid: wt.txid,
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      e.validate(bt), V(bt);
      try {
        await e.chain.broadcast(wt.raw, wt.txid), V({ ...bt, status: "pending" }), x = `${S.liked ? "♥ Liked" : "Unliked"} ${B}`, I = "";
        try {
          (T = e.likeSent) == null || T.call(e, S.song, S.liked);
        } catch {
        }
      } catch ($n) {
        if (V({ ...bt, status: Ca($n) ? "failed" : "unknown", note: $n.message, ...Ca($n) ? { raw: void 0 } : {} }), I = $n.message, Ca($n)) try {
          (z = e.likeFailed) == null || z.call(e, S.song);
        } catch {
        }
      }
      o = await qn(s);
    } catch (He) {
      I = "Like not sent: " + (He instanceof Error ? He.message : "the listening wallet is unavailable");
      try {
        (X = e.likeFailed) == null || X.call(e, S.song);
      } catch {
      }
    } finally {
      l = !1, e.changed(), yo();
    }
  }
  return { snapshot: ga, refresh: _r, onListened: $i, heart: ks, toggleLike: Qn, ...vr };
}
const A2 = ["Connect", "Passkey", "Link & fund", "Listen"], E2 = ["Passkey", "Add 1 STX", "Listen"], zh = (e) => e ? E2 : A2;
function kT(e) {
  if (e.solo) return AT(e);
  const t = A2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function AT(e) {
  const t = E2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function ET(e, t) {
  return !t || t.at >= zh(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const $T = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, IT = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function Am(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !IT(r.id)));
}
const LT = {}, CT = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, TT = (e) => {
  const t = LT;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, NT = (e) => `/hiro/${e}`, BT = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, $2 = (e) => {
  const t = TT(e);
  if (t)
    return [BT(t)];
  const n = CT[e];
  return typeof window < "u" ? [`${window.location.origin}${NT(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, _T = {}, Em = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, MT = "xtrata.log.enabled", PT = "xtrata.log.level", HT = "xtrata.log.tags", OT = "xtrata.log.dedupe", Vl = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, UT = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, DT = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, FT = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, jT = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, RT = () => {
  const e = _T ?? {}, t = Vl(MT) ?? e.VITE_LOG_ENABLED, n = Vl(PT) ?? e.VITE_LOG_LEVEL, r = Vl(HT) ?? e.VITE_LOG_TAGS, s = Vl(OT) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: UT(t),
    level: DT(n) ?? "warn",
    tags: jT(r),
    dedupe: FT(s)
  };
}, zT = (e, t, n) => !e.enabled || Em[n] < Em[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), I2 = (e, t, n, r) => {
  const s = RT();
  if (!zT(s, t, e) || qT(s.dedupe, e, t, n))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, Ic = /* @__PURE__ */ new Set();
let $m = null;
const VT = 800, XT = (e) => e.replace(/\s+/g, " ").trim(), GT = (e, t, n, r) => [
  `level:${e}`,
  `tag:${t}`,
  `msg:${XT(n)}`
].join("|"), qT = (e, t, n, r, s) => {
  if ($m !== e && (Ic.clear(), $m = e), !e || t === "debug")
    return !1;
  const o = GT(t, n, r);
  return Ic.has(o) ? !0 : (Ic.add(o), Ic.size > VT && Ic.clear(), !1);
}, Vh = (e, t, n) => I2("debug", e, t, n), Im = (e, t, n) => I2("warn", e, t, n), p0 = {}, KT = "https://explorer.hiro.so", YT = {
  mainnet: ["https://api.bnsv2.com"],
  testnet: ["https://api.bnsv2.com/testnet"]
}, WT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, JT = (e) => {
  const t = p0;
  return e === "testnet" ? t.VITE_STACKS_EXPLORER_BASE_TESTNET || t.VITE_STACKS_EXPLORER_BASE : t.VITE_STACKS_EXPLORER_BASE_MAINNET || t.VITE_STACKS_EXPLORER_BASE;
}, ZT = (e) => {
  const t = p0;
  return e === "testnet" ? t.VITE_BNSV2_API_BASE_TESTNET || t.VITE_BNSV2_API_BASE : t.VITE_BNSV2_API_BASE_MAINNET || t.VITE_BNSV2_API_BASE;
}, QT = () => "/explorer", eN = (e) => `/bnsv2/${e}`, L2 = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, tN = (e) => {
  const t = JT(e);
  return t ? [L2(t)] : typeof window < "u" ? [`${window.location.origin}${QT()}`] : [KT];
}, nN = (e) => {
  const t = p0, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : WT[e];
}, rN = (e) => {
  const t = ZT(e);
  if (t)
    return [L2(t)];
  const n = YT[e];
  if (typeof window < "u") {
    const r = `${window.location.origin}${eN(e)}`;
    return [r, ...n.filter((s) => s !== r)];
  }
  return n;
}, oN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, sN = "v5", iN = (e) => e.trim().toLowerCase(), C2 = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return oN.test(n) ? n : null;
}, aN = (e) => `xtrata.bns.${sN}.${e.network}.${e.kind}.${iN(
  e.value
)}`, cN = (e) => e.replace(/\/+$/, ""), lN = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), Lm = (e) => {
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
}, Ta = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, uN = (e) => {
  var u, d;
  let t;
  try {
    t = Ar(pL(e));
  } catch {
    return null;
  }
  const n = Ta(t);
  if (!n || n.success === !1)
    return null;
  const r = Ta(n.value), s = Ta(r == null ? void 0 : r.value), o = Ta(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Lm((u = Ta(o.name)) == null ? void 0 : u.value), a = Lm((d = Ta(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : C2(`${i}.${a}`);
}, dN = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${cN(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [JS(BS(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : uN(o.result);
}, fN = async (e) => {
  const t = e.address.trim();
  if (!fi(t))
    return null;
  const n = nN(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of $2(e.network))
    try {
      return await dN({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return Vh("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: lN(r)
  }), null;
}, hN = 2, gf = 2, pN = 400, gN = 1200, yN = 120, mN = 1e4, wN = 3, T2 = 1e4, bN = 6e4, Cm = 6 * 60 * 60 * 1e3, SN = (e) => new Promise((t) => {
  setTimeout(t, e);
}), pi = (e) => {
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
class cc extends Error {
  constructor(n, r) {
    super(`BNS calls paused for ${n}ms`);
    Ci(this, "retryAfterMs");
    Ci(this, "scope");
    this.name = "BnsBackoffError", this.retryAfterMs = n, this.scope = r;
  }
}
const N2 = (e) => {
  const t = pi(e).toLowerCase();
  return t.includes("429") || t.includes("too many requests") || t.includes("rate limit");
}, xN = (e) => {
  const n = pi(e).match(/\((\d{3})\)/);
  if (!n)
    return null;
  const r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}, vN = (e) => {
  const t = pi(e).toLowerCase();
  return t.includes("failed to fetch") || t.includes("networkerror") || t.includes("timeout") || t.includes("cors") || t.includes("access-control-allow-origin");
}, B2 = (e) => {
  if (e instanceof cc || N2(e) || vN(e))
    return !0;
  const t = xN(e);
  return t !== null && t >= 500 && t < 600;
}, Tm = /* @__PURE__ */ new Map(), kN = (e) => {
  var n;
  return ((n = e.split(":")[0]) == null ? void 0 : n.trim().toLowerCase()) || "default";
}, g0 = (e) => {
  const t = Tm.get(e);
  if (t)
    return t;
  const n = {
    failureCount: 0,
    failureWindowStart: 0,
    backoffUntil: 0,
    backoffMs: T2
  };
  return Tm.set(e, n), n;
}, Xh = (e) => Math.max(0, g0(e).backoffUntil - Date.now()), Nm = (e) => Xh(e) > 0, AN = (e) => {
  const t = g0(e);
  t.failureCount = 0, t.failureWindowStart = 0, t.backoffUntil = 0, t.backoffMs = T2;
}, EN = (e, t) => {
  if (!B2(t))
    return;
  const n = g0(e), r = Date.now();
  r - n.failureWindowStart > mN && (n.failureWindowStart = r, n.failureCount = 0), n.failureCount += 1, !(n.failureCount < wN) && (n.failureCount = 0, n.failureWindowStart = r, !(r < n.backoffUntil) && (n.backoffUntil = r + n.backoffMs, n.backoffMs = Math.min(
    bN,
    Math.floor(n.backoffMs * 1.6)
  )));
}, $N = (e, t, n) => {
  const r = t ? Math.max(n, gN) : n, s = Math.floor(Math.random() * yN);
  return r * Math.pow(2, e) + s;
};
let Xl = 0;
const Bm = [], IN = async (e) => new Promise((t, n) => {
  const r = () => {
    Xl += 1, e().then(t).catch(n).finally(() => {
      Xl = Math.max(0, Xl - 1);
      const s = Bm.shift();
      s && s();
    });
  };
  if (Xl < hN) {
    r();
    return;
  }
  Bm.push(r);
}), y0 = async (e) => {
  var r;
  const t = kN(e.context);
  if (Nm(t))
    throw new cc(Xh(t), t);
  let n = null;
  for (let s = 0; s <= gf; s += 1) {
    if ((r = e.signal) != null && r.aborted)
      throw new Error("BNS request aborted");
    try {
      const o = await IN(e.task);
      return AN(t), o;
    } catch (o) {
      n = o;
      const i = N2(o);
      if (EN(t, o), (i || s >= gf) && Vh("bns", "BNS request failed", {
        context: e.context,
        scope: t,
        attempt: s,
        rateLimited: i,
        error: pi(o)
      }), s >= gf)
        break;
      const a = $N(s, i, pN);
      await SN(a);
    }
  }
  throw Vh("bns", "BNS request exhausted retries", {
    context: e.context,
    scope: t,
    error: pi(n)
  }), n && B2(n) && Nm(t) ? new cc(Xh(t), t) : n instanceof Error ? n : new Error(pi(n));
}, Gl = "bnsv2-api", _m = "hiro-names-api", yf = "explorer-html", Mm = /\/address\/([A-Z0-9]{40,64})(?:[?"'/<#]|$)/gi, Pm = /"(?:address|owner|owner_address|principal)"\s*:\s*"([A-Z0-9.]+)"/gi, Hm = /\b(S[PTMN][A-Z0-9]{38})\b/g, _2 = (e) => e.replace(/\/+$/, ""), ji = (e) => {
  const t = e.trim();
  if (!t)
    return null;
  const n = t.split(".")[0] ?? t;
  return fi(n) ? n : null;
}, LN = (e) => {
  const t = /* @__PURE__ */ new Set();
  Mm.lastIndex = 0;
  let n = null;
  for (; (n = Mm.exec(e)) !== null; ) {
    const o = ji(n[1] ?? "");
    o && t.add(o);
  }
  Pm.lastIndex = 0;
  let r = null;
  for (; (r = Pm.exec(e)) !== null; ) {
    const o = ji(r[1] ?? "");
    o && t.add(o);
  }
  Hm.lastIndex = 0;
  let s = null;
  for (; (s = Hm.exec(e)) !== null; ) {
    const o = ji(s[1] ?? "");
    o && t.add(o);
  }
  return Array.from(t.values())[0] ?? null;
}, jc = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, M2 = (e) => {
  const t = jc(e);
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
    const i = ji(o);
    if (i)
      return i;
  }
  const r = (o) => {
    if (!o)
      return null;
    if (typeof o == "string") {
      const d = ji(o);
      if (d)
        return d;
      const f = o.trim();
      if (f.startsWith("{") && f.endsWith("}") || f.startsWith("[") && f.endsWith("]"))
        try {
          return r(JSON.parse(f));
        } catch {
          return null;
        }
      return null;
    }
    if (Array.isArray(o)) {
      for (const d of o) {
        const f = r(d);
        if (f)
          return f;
      }
      return null;
    }
    const i = jc(o);
    if (!i)
      return null;
    const a = [
      i.owner,
      i.address,
      i.owner_address,
      i.principal,
      i.stx,
      i.stacks,
      i.stacks_address,
      i.stacksAddress
    ];
    for (const d of a) {
      if (typeof d != "string")
        continue;
      const f = ji(d);
      if (f)
        return f;
    }
    const u = i.addresses;
    if (Array.isArray(u))
      for (const d of u) {
        const f = jc(d);
        if (!f || typeof f.address != "string")
          continue;
        const l = typeof f.network == "string" ? f.network.trim().toLowerCase() : "";
        if (l && l !== "stx" && l !== "stacks" && l !== "stacks-mainnet" && l !== "stacks-testnet")
          continue;
        const g = ji(
          f.address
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
}, P2 = async (e, t, n) => {
  const r = t.startsWith("/") ? t : `/${t}`, s = `${_2(e)}${r}`, o = await fetch(s, {
    method: "GET",
    headers: { accept: "application/json" },
    signal: n
  });
  if (o.status === 404)
    return { status: "not-found", json: null };
  if (!o.ok)
    throw new Error(`BNS API lookup failed (${o.status})`);
  return { status: "ok", json: await o.json() };
}, CN = async (e, t, n, r) => {
  const s = t.startsWith("/") ? t : `/${t}`, o = s.includes("?") ? "&" : "?", i = `${_2(e)}${s}${o}chain=${encodeURIComponent(
    n
  )}`, a = await fetch(i, {
    method: "GET",
    headers: { accept: "text/html,application/xhtml+xml" },
    signal: r
  });
  if (a.status === 404)
    return { status: "not-found", html: "" };
  if (!a.ok)
    throw new Error(`Explorer page lookup failed (${a.status})`);
  return { status: "ok", html: await a.text() };
}, yu = /* @__PURE__ */ new Map(), mf = /* @__PURE__ */ new Map(), TN = (e) => {
  const t = Date.now(), n = yu.get(e);
  if (n) {
    if (t - n.updatedAt < Cm)
      return n;
    yu.delete(e);
  }
  if (typeof window > "u" || !window.localStorage)
    return null;
  try {
    const r = window.localStorage.getItem(e);
    if (!r)
      return null;
    const s = JSON.parse(r);
    return !s || typeof s.updatedAt != "number" ? null : t - s.updatedAt >= Cm ? (window.localStorage.removeItem(e), null) : (yu.set(e, s), s);
  } catch {
    return null;
  }
}, NN = (e, t) => {
  const n = { value: t, updatedAt: Date.now() };
  if (yu.set(e, n), !(typeof window > "u" || !window.localStorage))
    try {
      window.localStorage.setItem(e, JSON.stringify(n));
    } catch {
    }
}, BN = async (e, t) => {
  const n = mf.get(e);
  if (n)
    return n;
  const r = t().finally(() => mf.delete(e));
  return mf.set(e, r), r;
}, _N = async (e) => {
  let t = null;
  const n = $2(e.network);
  for (const r of n)
    try {
      const s = await y0({
        task: () => P2(
          r,
          `/v1/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${_m}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = M2(s.json);
      if (!o)
        continue;
      return {
        name: e.name,
        address: o,
        source: _m
      };
    } catch (s) {
      if (t = s, s instanceof cc)
        break;
    }
  if (t)
    throw t;
  return null;
}, MN = async (e) => {
  let t = null;
  const n = rN(e.network);
  for (const r of n)
    try {
      const s = await y0({
        task: () => P2(
          r,
          `/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Gl}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = jc(s.json), i = jc(o == null ? void 0 : o.data), a = i && typeof i.is_valid == "boolean" ? i.is_valid : !0, u = i && typeof i.revoked == "boolean" ? i.revoked : !1, d = o && typeof o.status == "string" ? o.status.trim().toLowerCase() : "";
      if (!a || u || d && d !== "active")
        return {
          name: e.name,
          address: null,
          source: Gl
        };
      const f = M2(s.json);
      return f ? {
        name: e.name,
        address: f,
        source: Gl
      } : {
        name: e.name,
        address: null,
        source: Gl
      };
    } catch (s) {
      if (t = s, s instanceof cc)
        break;
    }
  if (t)
    throw t;
  return null;
}, PN = async (e) => {
  let t = null, n = !1;
  const r = tN(e.network);
  for (const s of r)
    try {
      const o = await y0({
        task: () => CN(
          s,
          `/name/${encodeURIComponent(e.name)}`,
          e.network,
          e.signal
        ),
        context: `${yf}:name:${e.name}`,
        signal: e.signal
      });
      if (o.status === "not-found") {
        n = !0;
        continue;
      }
      const i = LN(o.html);
      if (!i) {
        n = !0;
        continue;
      }
      if (!fi(i)) {
        Im("bns", "Explorer name resolved to non-Stacks address", {
          name: e.name,
          address: i,
          source: yf
        }), n = !0;
        continue;
      }
      return {
        name: e.name,
        address: i,
        source: yf
      };
    } catch (o) {
      if (t = o, o instanceof cc)
        break;
      continue;
    }
  if (t)
    throw Im("bns", "Explorer name lookup failed", {
      name: e.name,
      error: pi(t)
    }), t;
  return n ? { name: e.name, address: null, source: null } : { name: e.name, address: null, source: null };
}, HN = async (e) => {
  const t = C2(e.name);
  if (!t)
    return { name: e.name.trim(), address: null, source: null };
  const n = aN({
    network: e.network,
    kind: "name",
    value: t
  }), r = TN(n);
  return r ? r.value : BN(n, async () => {
    let s = null, o = null, i = null;
    try {
      s = await MN({
        name: t,
        network: e.network,
        signal: e.signal
      });
    } catch (a) {
      o = a;
    }
    if (!s)
      try {
        s = await _N({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        i = a;
      }
    if (!s)
      try {
        s = await PN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        throw o || i || a;
      }
    if (!s) {
      const a = o ?? i;
      throw a instanceof Error ? a : new Error(pi(a));
    }
    return NN(n, s), s;
  });
};
function ON(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (a, u) => {
    u.pending = !0, u.failedAt = void 0, Promise.resolve().then(() => e(a)).then((d) => {
      u.pending = !1, d && (u.name = d, t());
    }).catch(() => {
      u.pending = !1, u.failedAt = s();
    });
  };
  return {
    get(a) {
      if (!a) return null;
      let u = o.get(a);
      return u ? !u.pending && u.name === null && u.failedAt !== void 0 && s() - u.failedAt >= r && i(a, u) : (u = { name: null, pending: !1 }, o.set(a, u), i(a, u)), u.name;
    }
  };
}
const Om = Object.freeze({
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
}), Um = Object.freeze({ 139: "melophonic" });
function Dm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(Om, n) ? Om[n] : Object.hasOwn(Um, n) ? Um[n] : t;
}
const Fm = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function jm(e, t = "") {
  return Object.hasOwn(Fm, String(e)) ? Fm[String(e)] : t;
}
const Bc = UC, UN = "Create a prefunded Xtrata radio gift batch", DN = (e) => ({
  domain: fr({ name: Gt(h0), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(UN),
    creator: Gt(e.creator),
    count: Fn(e.count),
    amount: Fn(BigInt(e.amount)),
    label: Gt(e.label),
    issued: Fn(e.issued),
    ...e.player ? { player: Gt(e.player) } : {}
  })
}), H2 = (e, t, n = uo) => Tn + BigInt(e) * Gn(n) + (t ? Ad : 0n), FN = (e, t = uo) => Number((f0 - Tn - (e ? Ad : 0n)) / Gn(t)), O2 = (e, t) => BigInt(e) * (t + ju);
function jN(e, t, n, r = uo) {
  const s = n ? Ad : 0n, o = t > Tn + s ? t - Tn - s : 0n, i = Number(o / Gn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Fu,
    fees: BigInt(i) * r,
    reserve: Tn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: ju,
    perCopy: t + ju,
    total: O2(e, t)
  };
}
const RN = (e) => e >= h2 && e <= f0, zN = 90, Rm = [30, 90], VN = "Extend my prefunded Xtrata radio gift batches; no spending permission", XN = (e) => ({
  domain: fr({ name: Gt(h0), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: Gt(VN), creator: Gt(e.creator), batch: Gt(e.batch), days: Fn(e.days), issued: Fn(e.issued) })
}), Rc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], ql = (e) => typeof e == "string" && Rc.some((t) => t.id === e), Ri = (e) => Rc.find((t) => t.id === e), GN = (e) => Rc.find((t) => e >= t.min) ?? Rc[Rc.length - 1];
function qN(e, t = uo) {
  return GN(e <= Tn ? 0 : Number((e - Tn) / Gn(t)));
}
const U2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], KN = "1000 Players";
function m0(e = Bc) {
  const t = [];
  for (const n of U2) {
    const r = H2(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${KN} ${String(i).padStart(2, "0")}`, amount: r, deposit: O2(o, r) });
    }
  }
  return t;
}
const w0 = (e = m0()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: U2.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), YN = 23 * 36e5, zm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function WN(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < YN ? "unpaid" : "todo";
}
function JN(e, t, n) {
  var a;
  const r = t.filter((u) => u.label === e.label && u.player === null && u.count === e.count && u.amount === e.amount.toString() && u.codes.length === e.count).map((u) => ({ b: u, state: WN(u, n) })).filter((u) => u.state !== "todo").sort((u, d) => zm(d.state) - zm(u.state) || d.b.at - u.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Vm(e, t, n = m0()) {
  var d;
  const r = n.map((f) => JN(f, e, t)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = w0(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const u = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: u, codes: u ? i : [], problems: s };
}
function ZN(e, t = m0()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = w0(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var l;
    const f = (l = n.tiers) == null ? void 0 : l.find((g) => g.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${Ri(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), u = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return u ? { ok: u, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: u, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Xm = 1800, wf = /* @__PURE__ */ new Map();
async function D2(e) {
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
function QN(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = wf.get(e), u = !!a && a.until > Date.now();
    o.textContent = u ? a.label : t, o.classList.toggle("is-done", u && a.ok), o.classList.toggle("is-failed", u && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      wf.set(e, { ...a, until: Date.now() + Xm });
      for (const u of document.querySelectorAll("button[data-feedback]"))
        u.dataset.feedback === e && (u.textContent = a.label, u.classList.remove("is-done", "is-failed", "is-pop"), u.offsetWidth, u.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        wf.delete(e), s();
      }, Xm + 50);
    }
  }, o;
}
const Kr = (e, t, n, r, s) => QN(e, t, async () => await D2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Xu() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Ti = "xtrata.radio.gift.incoming.v1", Gm = (e) => "xtrata.radio.gift.mine.v1:" + e, qm = (e) => "xtrata.radio.gift.batches.v1:" + e, ze = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pn = (e, t, n = "") => {
  const r = ze("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Lc = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Pr = (e) => io(e).replace(/\.?0+$/, "");
function eB(e) {
  let t = null;
  const n = ($) => [5e3, 1e4, 2e4, 3e4][$] ?? 6e4, r = (() => {
    try {
      const $ = new URL(location.href), G = new URLSearchParams($.hash.slice(1)).get("gift") ?? $.searchParams.get("gift");
      return G !== null && ($.searchParams.delete("gift"), history.replaceState(null, "", $.pathname + ($.search || ""))), ym(G) ? G : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const $ = JSON.parse(e.store.get(Ti) || "null");
      return ym($ == null ? void 0 : $.code) ? $.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Ti, JSON.stringify({ code: o, at: e.now() }));
    let $ = 0;
    const G = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (ie) => {
      const J = await ie.json().catch(() => ({}));
      if (ie.status === 404) {
        e.store.set(Ti, null), t = { ...t, error: (J == null ? void 0 : J.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!ie.ok) throw new Error("busy");
      const ee = J;
      t = { ...t, view: ee, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ee.status) && e.store.set(Ti, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void G(), n($++)));
    });
    G();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const $ = t == null ? void 0 : t.view;
    return !($ != null && $.player) || !i() ? null : { player: $.player, from: l($), plays: $c(BigInt($.amount)) };
  }, u = () => {
    const $ = t == null ? void 0 : t.view;
    return !$ || $.player || !i() ? null : { plays: $c(BigInt($.amount)), from: $.from ? e.who($.from) : null };
  }, d = () => {
    const $ = t == null ? void 0 : t.code;
    if (!$) return [];
    const G = `${location.origin}${location.pathname}#gift=${$}`;
    return [Kr("gift-pass-on", "Copy the link to pass on", () => G, "primary", e.changed)];
  }, f = () => {
    t = null, e.store.set(Ti, null), e.changed();
  }, l = ($) => $.from ? e.who($.from) : $.label ? `Xtrata Radio · ${$.label}` : "Xtrata Radio";
  let g = {};
  const w = ($) => {
    if (g.box) return g.box;
    const G = ze("div", "", "ppp-gift-check");
    g.box = G;
    const ie = () => {
      const J = window.turnstile;
      !J || g.rendered || (g.rendered = !0, J.render(G, { sitekey: $, callback: (ee) => {
        g.token = ee, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) ie();
    else {
      const J = document.createElement("script");
      J.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", J.async = !0, J.onload = ie, document.head.append(J);
    }
    return G;
  }, v = ($) => {
    queueMicrotask(() => void $());
  };
  let x;
  async function I($) {
    var J, ee, Ee, ce, be, Ie, ht, et, mt;
    if (!t || t.claiming || !$.listening) return;
    const G = !!((J = t.view) != null && J.player);
    if (G && !$.root) return;
    t.claiming = !0, t.error = void 0, (ee = e.claiming) == null || ee.call(e, !0), e.changed();
    const ie = async (Bt) => {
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
      let Bt = 0, Ct = $.listening, dt;
      if (G) {
        const hn = Number((Ee = await e.json("/radio/gift/slots?root=" + encodeURIComponent($.root))) == null ? void 0 : Ee.next);
        if (!Number.isSafeInteger(hn) || hn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Bt = hn;
        for (let Co = 0; ; Co++) {
          const Dr = await e.album.bind(Bt);
          if (Ct = Dr.address, dt = await ie({ wallet: Ct, binding: Dr }), dt.res.status === 409 && /just taken/.test(((ce = dt.r) == null ? void 0 : ce.error) || "") && Co < 5) {
            Bt += 1;
            continue;
          }
          break;
        }
      } else dt = await ie({ wallet: Ct });
      const { res: Kt, r: Sn } = dt;
      if (Kt.status === 503 && /sending another gift/.test((Sn == null ? void 0 : Sn.error) || "")) {
        t.waiting = !0, (be = e.claiming) == null || be.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!Kt.ok) {
        const hn = String((Sn == null ? void 0 : Sn.error) || "");
        if (Kt.status === 404 || Kt.status === 410 || Kt.status === 409 && /already had a gift|brand-new|already have this album/.test(hn))
          throw e.store.set(Ti, null), new Error(hn || "This gift cannot be opened.");
        if (Kt.status === 429 || Kt.status === 403 || Kt.status === 400 && !/wallet number/i.test(hn)) throw new Error(hn || `Could not open the gift (${Kt.status}).`);
        const Dr = /topping up/.test(hn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(hn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(hn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Dr), { retry: !0, slow: /topping up|not paid for yet/.test(hn) });
      }
      t.done = !0, e.store.set(Ti, null), G ? await e.album.arrived(Bt, Ct, Sn.txid, BigInt(Sn.amount)) : e.giftSent(Sn.txid, BigInt(Sn.amount));
    } catch (Bt) {
      const Ct = Bt, dt = Ct.name === "TypeError" || Ct.name === "AbortError" || Ct.name === "TimeoutError" || /wallet number/i.test(Ct.message);
      if (Ct.retry || dt) {
        const Kt = t.tries ?? 0;
        t.tries = Kt + 1, t.retry = { text: Ct.retry ? Ct.message : "Still sending your gift… the network is slow, trying again." }, (Ie = e.claiming) == null || Ie.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, Ct.slow ? 6e4 : n(Kt));
      } else
        t.error = Ct.message, (ht = e.claiming) == null || ht.call(e, !1);
      g.token = void 0;
      try {
        (mt = (et = window.turnstile) == null ? void 0 : et.reset) == null || mt.call(et, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let j = null;
  function H($) {
    if (!$.listening || !$.depositPending || $.step !== "fund")
      return j = null, [];
    if (!j || j.wallet !== $.listening || e.now() - j.at > 3e4) {
      const ie = $.listening;
      j = { ...(j == null ? void 0 : j.wallet) === ie ? j : {}, wallet: ie, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(ie)).then((J) => {
        var ee, Ee;
        (j == null ? void 0 : j.wallet) === ie && (j.state = (ee = J == null ? void 0 : J.gift) == null ? void 0 : ee.state, j.problem = ((Ee = J == null ? void 0 : J.gift) == null ? void 0 : Ee.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(j.state === "sending" && j.problem)) return [];
    const G = ze("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return G.title = `Network reply: ${j.problem}`, [G];
  }
  function L($, G, ie = !1) {
    var Ie, ht;
    const J = G.player, ee = BigInt(G.amount), Ee = ie ? [] : [ze("p", `🎁 ${l(G)} sent you “${J.title}”${J.subtitle ? ` by ${J.subtitle}` : ""}: ${Or(J).length} ${Or(J).length === 1 ? "song" : "songs"} and ${$c(ee).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!$.root && ["fund", "ready", "over", "link"].includes($.step))) {
      if (ie) return Ee;
      if (Ee.push(ze("p", $.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : $.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), $.step === "intro") {
        const et = document.createElement("details");
        et.className = "ppp-how";
        const mt = document.createElement("summary");
        mt.textContent = "How does this work?", et.append(mt, ze("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), Ee.push(et);
      }
      return Ee;
    }
    if ($.walletCannotAlbums)
      return Ee.push(ze("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), Ee;
    const be = (ht = (Ie = $.gate) == null ? void 0 : Ie.gifts) == null ? void 0 : ht.turnstileSiteKey;
    return be && !g.token ? Ee.push(ze("p", "One quick check and it is yours:", "ppp-mute"), w(be)) : !t.claiming && !t.error && !t.waiting && !t.retry && v(() => I($)), Ee.push(...D($, "Sending your album…")), Ee;
  }
  function D($, G) {
    const ie = [];
    return t.claiming || t.waiting ? ie.push(ze("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : G, "ppp-cyan")) : t.retry && ie.push(ze("p", t.retry.text, "ppp-warn"), Pn("Try now", () => {
      clearTimeout(x), t.retry = void 0, I($);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? ie.push(ze("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : t.error && ie.push(ze("p", t.error, "ppp-bad"), Pn("Try again", () => {
      t.error = void 0, I($);
    })), ie;
  }
  const O = ($) => {
    var G;
    return !!t && !t.done && !t.error && i() && !!$.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !$.linked && !$.creditedTo && ($.createdHere || $.brandNew || !!((G = t.view) != null && G.player)) && ($.balance ?? 0n) === 0n && !$.entries.length);
  };
  function U($, G = {}) {
    var Ct, dt, Kt, Sn;
    const ie = H($);
    if (!t || ["off", "elsewhere"].includes($.step)) return ie;
    const J = t.view;
    if (t.error && !J) return [ze("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!J) return [ze("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return ie;
    if (J.status === "claimed" || J.status === "claiming") return [ze("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(J.status)) return [ze("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (J.status === "pending-deposit") return [ze("p", `🎁 ${l(J)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (J.player) return [...L($, J, !!G.bare), ...ie];
    const ee = !!$.listening && (!($.createdHere || $.brandNew) || !!$.linked || !!$.creditedTo || ($.balance ?? 0n) > 0n || $.entries.length > 0), Ee = ee ? ((Ct = e.claimNew) == null ? void 0 : Ct.call(e, $)) ?? null : null, ce = Ee ? ((dt = e.replaceOld) == null ? void 0 : dt.call(e, $)) ?? null : null;
    if (Ee && ce)
      return [
        ze("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Pn("Replace my old player", ce, "primary"),
        Pn("Keep both players", Ee, "quiet"),
        Pn("Not now", f, "quiet")
      ];
    if (Ee)
      return [
        ze("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Pn("Claim it as a new player", Ee, "primary"),
        Pn("Not now", f, "quiet")
      ];
    if (ee)
      return [ze("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")];
    const be = BigInt(J.amount), Ie = $c(be).toLocaleString(), ht = ze(
      "p",
      `🎁 ${l(J)} sent you ${Pr(be)} STX of on-chain music: about ${Ie} paid plays.`,
      "ppp-gift"
    ), et = G.bare ? [] : [ht], mt = !!$.listening && ($.createdHere || $.brandNew) && !$.linked && !$.creditedTo && $.step === "fund" && ($.balance ?? 1n) === 0n && !$.depositPending && !$.entries.length, Bt = (Sn = (Kt = $.gate) == null ? void 0 : Kt.gifts) == null ? void 0 : Sn.turnstileSiteKey;
    return mt ? (Bt && !g.token ? et.push(ze("p", "One quick check and it is yours:", "ppp-mute"), w(Bt)) : !t.claiming && !t.error && !t.waiting && !t.retry && v(() => I($)), et.push(...D($, "Sending your gift…"))) : $.step === "intro" ? G.bare || et.push(ze("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : $.listening && $.linked ? et.push(ze("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : $.listening && ($.balance ?? 0n) > 0n && et.push(ze("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")), et;
  }
  async function se($, G, ie) {
    var J;
    try {
      const ee = await e.json("/radio/gift/for?wallet=" + encodeURIComponent($));
      if ((J = ee == null ? void 0 : ee.gift) != null && J.returnTo) return { ok: !0, funder: ee.gift.returnTo, txId: ee.gift.txid ?? void 0, amount: ee.gift.amount, distinct: 1 };
    } catch {
      if (ie) return { ok: !1 };
    }
    return G();
  }
  const Q = ze("div", "", "ppp-gift-fold");
  let W = 250000n, b = "", E = "";
  const Y = ($) => {
    try {
      const G = JSON.parse(e.store.get(Gm($)) || "[]");
      return Array.isArray(G) ? G : [];
    } catch {
      return [];
    }
  }, R = ($, G) => e.store.set(Gm($), JSON.stringify(G.slice(0, 50)));
  async function ne($) {
    const G = Y($);
    for (const ie of G)
      if (!(ie.view && ["claimed", "refunded", "expired"].includes(ie.view.status)))
        try {
          ie.view = !ie.view || ie.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: ie.id, ...ie.txid ? { txid: ie.txid } : {} }) }) : await e.json("/radio/gift?id=" + ie.id), ie.error = void 0;
        } catch (J) {
          ie.error = J.message;
        }
    R($, G), e.changed();
  }
  async function re($) {
    if (b) return;
    b = "Starting your gift…", E = "", e.changed();
    let G = null;
    try {
      G = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: $, amount: W.toString() }) });
      const ie = Y($);
      ie.unshift({ id: G.id, code: G.code, amount: W.toString(), at: e.now() }), R($, ie), b = "Approve the gift in your wallet…", e.changed();
      const J = await e.pay($, G.depositTo, BigInt(G.deposit), G.memo), ee = Y($), Ee = ee.find((ce) => ce.id === G.id);
      Ee && (Ee.txid = J, Ee.view = { status: "pending-deposit", amount: W.toString(), source: "friend", from: $, label: "", expires: 0 }), R($, ee), E = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ne($);
    } catch (ie) {
      E = ie.message || "Not sent.";
    } finally {
      b = "", e.changed();
    }
  }
  const Se = ($) => "xtrata.radio.gift.players.v1:" + $, Ce = ($) => {
    try {
      const G = JSON.parse(e.store.get(Se($)) || "[]");
      return Array.isArray(G) ? G.filter((ie) => ie && /^[0-9a-f]{16}$/.test(ie.id)) : [];
    } catch {
      return [];
    }
  };
  async function rt($, G) {
    var ie;
    if (!b) {
      b = "Checking the player…", E = "", e.changed();
      try {
        const J = G.tracks.split(/[\s,]+/).filter(Boolean).map((et) => Number(et.replace(/^#/, ""))), ee = (G.explicit ?? "").split(/[\s,]+/).map((et) => et.replace(/^#/, "")).filter(Boolean).map(Number), Ee = p2({ title: G.title.trim(), subtitle: G.subtitle.trim(), tracks: J, cover: (ie = G.cover) != null && ie.trim() ? Number(G.cover.trim().replace(/^#/, "")) : null, ...ee.length ? { explicit: ee } : {} });
        b = "Sign in your wallet…", e.changed();
        const ce = { admin: $, hash: g2(Ee), issued: e.now() }, be = await e.sign($, jC(ce));
        b = "Making the player…", e.changed();
        const Ie = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: Ee, request: ce, signature: be }) }), ht = Ce($).filter((et) => et.id !== Ie.id);
        ht.unshift({ id: Ie.id, title: Ie.title, tracks: Ie.tracks }), e.store.set(Se($), JSON.stringify(ht.slice(0, 30))), E = `${Ie.existing ? "That player already exists" : "Player made"} ✓ “${Ie.title}” · ${Ie.tracks} songs. Pick it below for a batch.`;
      } catch (J) {
        E = J.message || "Not made.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const N = ($, G) => OC($ || location.origin + "/radio.html", G), M = ($) => {
    try {
      const G = JSON.parse(e.store.get(qm($)) || "[]");
      return Array.isArray(G) ? G.filter((ie) => ie && /^[0-9a-f]{16}$/.test(ie.id) && Array.isArray(ie.codes)) : [];
    } catch {
      return [];
    }
  }, le = ($, G) => e.store.set(qm($), JSON.stringify([...G.filter((ie) => ie.codes.length), ...G.filter((ie) => !ie.codes.length)].slice(0, 80))), _e = ($) => !!$.view && $.view.status === "live" && $.view.copies.waiting + $.view.copies.claiming + $.view.copies.refunding === 0, Be = ($, G) => e.json($, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(G) });
  let Je = 0;
  async function qt($) {
    const G = M($);
    for (const J of G)
      if (!_e(J))
        try {
          J.view = !J.view || J.view.status === "pending-deposit" ? await Be("/radio/gift/batch/confirm", { id: J.id, ...J.txid ? { txid: J.txid } : {} }) : await e.json("/radio/gift/batch?id=" + J.id), J.error = void 0;
        } catch (ee) {
          J.error = ee.message;
        }
    try {
      const J = await e.json("/radio/gift/batches?creator=" + encodeURIComponent($));
      for (const ee of (J == null ? void 0 : J.batches) ?? []) {
        const Ee = G.find((ce) => ce.id === ee.id);
        if (Ee) {
          Ee.error || (Ee.view = ee);
          continue;
        }
        G.push({ id: ee.id, codes: [], count: ee.count, amount: ee.amount, label: ee.label, player: ee.player, depositTo: "", deposit: ee.deposit, memo: ee.memo, at: 0, view: ee });
      }
    } catch {
    }
    const ie = /* @__PURE__ */ new Map();
    for (const J of M($)) (!ie.has(J.id) || J.codes.length > ie.get(J.id).codes.length) && ie.set(J.id, J);
    for (const J of G) {
      const ee = ie.get(J.id);
      ee ? ie.set(J.id, { ...ee, view: J.view ?? ee.view, error: J.error, txid: ee.txid ?? J.txid, codes: ee.codes.length >= J.codes.length ? ee.codes : J.codes, depositTo: ee.depositTo || J.depositTo }) : ie.set(J.id, J);
    }
    le($, [...ie.values()]), e.changed();
  }
  async function Qe($, G) {
    const ie = M($).find((J) => J.id === G);
    if (!(!ie || !ie.depositTo || b)) {
      b = "Approve the payment in your wallet…", E = "", e.changed();
      try {
        const J = await e.pay($, ie.depositTo, BigInt(ie.deposit), ie.memo), ee = M($), Ee = ee.find((ce) => ce.id === G);
        Ee && (Ee.txid = J), le($, ee), E = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", qt($);
      } catch (J) {
        E = `${/cancel/i.test(J.message) ? "Payment cancelled." : J.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", e.changed();
      }
    }
  }
  async function ve($, G, ie, J) {
    if (b) return;
    if (!G.ok) {
      E = G.reason, e.changed();
      return;
    }
    b = "Sign in your wallet…", E = "", e.changed();
    let ee = null;
    try {
      const Ee = { creator: $, count: G.count, amount: G.amount.toString(), label: ie, issued: e.now(), ...J ? { player: J } : {} }, ce = await e.sign($, DN(Ee));
      b = "Making your links…", e.changed(), ee = await Be("/radio/gift/batch", { request: Ee, signature: ce });
      const be = M($);
      be.unshift({ id: ee.id, codes: ee.codes, count: G.count, amount: ee.amount, label: ie, player: J ?? null, depositTo: ee.depositTo, deposit: ee.deposit, memo: ee.memo, at: e.now() }), le($, be);
    } catch (Ee) {
      E = Ee.message || "Not made.", b = "", e.changed();
      return;
    }
    b = "", e.changed(), await Qe($, ee.id);
  }
  async function Ne($, G, ie) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", E = "", e.changed();
      try {
        const J = { creator: $, batch: G, days: ie, issued: e.now() }, ee = await e.sign($, XN(J));
        b = "Extending…", e.changed();
        const Ee = await Be("/radio/gift/batch/extend", { request: J, signature: ee }), ce = M($);
        for (const be of (Ee == null ? void 0 : Ee.batches) ?? []) {
          const Ie = ce.find((ht) => ht.id === be.id);
          Ie && (Ie.view = be, Ie.error = void 0);
        }
        le($, ce), E = Ee != null && Ee.extended ? `Extended ✓ ${Ee.extended === 1 ? "That batch has" : `${Ee.extended} batches have`} ${ie} more days.` : "There was nothing live to extend.";
      } catch (J) {
        E = /cancel/i.test(J.message || "") ? "Cancelled. Nothing changed." : J.message || "Not extended.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const he = ($) => Math.max(0, Math.ceil(($ - e.now()) / 864e5));
  function de($, G) {
    const ie = G.filter((Ee) => {
      var ce;
      return ((ce = Ee.view) == null ? void 0 : ce.status) === "live" && Ee.view.copies.waiting > 0;
    });
    if (!ie.length) return null;
    const J = Math.min(...ie.map((Ee) => Ee.view.expires)), ee = ze("p", "", "ppp-batch-extend");
    ee.append(ze("span", `${ie.length} live ${ie.length === 1 ? "batch" : "batches"} · the first runs out in ${he(J)} days. Extend ${ie.length === 1 ? "it" : "them all"}: `));
    for (const Ee of Rm) {
      const ce = Pn(`+${Ee} days`, () => void Ne($, "all", Ee), "tiny");
      ce.disabled = !!b, ee.append(ce);
    }
    return ee;
  }
  const A = () => P(!!ft.value, rn.value, nt.value);
  function P($, G, ie) {
    const J = G === "max" ? FN($) : Number(G), ee = H2(J, $), Ee = Number(ie);
    return !Number.isInteger(Ee) || Ee < 1 || Ee > Bc ? { ok: !1, reason: `Make 1 to ${Bc} copies at a time.`, album: $, plays: J, amount: ee, count: Ee } : RN(ee) ? { ok: !0, reason: "", album: $, plays: J, amount: ee, count: Ee, bill: jN(Ee, ee, $) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: $, plays: J, amount: ee, count: Ee };
  }
  const V = () => {
    var $;
    return (($ = e.batchDays) == null ? void 0 : $.call(e)) ?? zN;
  }, ge = ($ = A()) => {
    if (!$.ok) return $.reason;
    const G = $.bill;
    return `Each copy: ${$.plays.toLocaleString()} paid plays (${Pr(G.holders)} to song holders, ${Pr(G.fees)} network fees)${$.album ? `, ${Pr(G.float)} for the album’s likes` : ""}, ${Pr(G.reserve)} kept so a listener can return what is left, + ${Pr(G.sendFee)} to send it = ${Pr(G.perCopy)} STX. ${$.count} copies = ${Pr(G.total)} STX, paid now in one payment. Copies nobody claims within ${V()} days come back to you, and you can extend that at any time.`;
  }, we = ($, G) => G.codes.map((ie) => N($, ie)), Xe = ze("input");
  Xe.type = "range", Xe.min = String(h2), Xe.max = String(f0), Xe.step = "10000", Xe.value = String(W), Xe.setAttribute("aria-label", "Gift amount");
  const at = ze("p", "", "ppp-gift-amount"), qe = Pn("", () => {
    const $ = e.main();
    $ && re($);
  }, "primary"), $e = () => {
    at.textContent = Ke(), qe.textContent = `Gift ${Pr(W)} STX`;
  };
  Xe.oninput = () => {
    W = BigInt(Xe.value), $e();
  };
  const Ke = () => `${Pr(W)} STX · about ${$c(W).toLocaleString()} paid plays · you pay ${Pr(W + ju)} STX with the network fee`;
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
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ...uf])].sort((G, ie) => G - ie)) rn.append(Lc(`${$.toLocaleString()} plays`, String($)));
  rn.append(Lc("Max (1 STX)", "max")), rn.value = String(uf[0]);
  const nt = ze("input");
  nt.type = "number", nt.min = "1", nt.max = String(Bc), nt.value = "10", nt.setAttribute("aria-label", "Copies");
  const _ = ze("input");
  _.maxLength = 40, _.placeholder = "Label, e.g. Opera launch", _.setAttribute("aria-label", "Batch label");
  const oe = ze("p", "", "ppp-mute"), Z = () => {
    oe.textContent = ge();
  };
  for (const $ of [ft, rn, nt])
    $.oninput = Z, $.onchange = Z;
  Z();
  let k = null, C = 0;
  async function q() {
    C = e.now();
    try {
      k = ZN(await e.json("/radio/giveaway/players"));
    } catch {
      k = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const te = ($, G) => {
    var J;
    if (((J = Vm(M($), e.now()).next) == null ? void 0 : J.n) !== G.n) {
      E = "That batch is already made. Check again.", e.changed();
      return;
    }
    ve($, P(!1, String(G.plays), String(G.count)), G.label);
  };
  function fe($) {
    var ce;
    const G = Vm(M($), e.now()), ie = w0(), J = ze("div", "", "ppp-drop");
    J.append(
      ze("p", `The ${ie.players.toLocaleString("en-GB")} players (admin) · ${G.done} of ${ie.batches} batches live`, "ppp-cyan"),
      ze("p", `${ie.tiers.map((be) => `${be.count} ${Ri(be.id).name}`).join(", ")}. ${ie.batches} batches, ${Pr(ie.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ee = ze("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const be of G.steps) {
      const Ie = ze("li"), ht = be.state === "live" ? "✓" : be.state === "touched" ? "!" : be.state === "todo" ? "○" : "…";
      if (Ie.append(ze("span", `${ht} ${be.step.n}. ${Ri(be.step.tier).name} · ${be.step.count} × ${be.step.plays.toLocaleString("en-GB")} plays · ${Pr(be.step.deposit)} STX`, "t"), ze("span", be.detail, be.state === "live" ? "ppp-ok" : be.state === "touched" ? "ppp-warn" : "ppp-mute")), be.state === "todo" && ((ce = G.next) == null ? void 0 : ce.n) === be.step.n) {
        const et = Pn("Sign and pay", () => te($, be.step), "tiny");
        et.disabled = !!b, Ie.append(et);
      }
      if (be.state === "unpaid" && be.batch) {
        const et = Pn("Pay now", () => void Qe($, be.batch.id), "tiny");
        et.disabled = !!b, Ie.append(et);
      }
      ee.append(Ie);
    }
    J.append(ee);
    for (const be of G.problems) J.append(ze("p", be, "ppp-warn"));
    G.ready ? J.append(
      ze("p", `All ${ie.batches} batches are live: ${G.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Kr("drop-copy", `Copy the ${G.codes.length.toLocaleString("en-GB")} links`, () => G.codes.join(`
`), "tiny", e.changed)
    ) : J.append(ze("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - C > 6e4 && q(), k && J.append(ze("p", k.text, k.ok ? "ppp-ok" : "ppp-mute"));
    const Ee = Pn("Check again", () => {
      Je = e.now(), qt($), q();
    }, "tiny");
    return Ee.disabled = !!b, J.append(Ee), J;
  }
  function Ae($, G, ie) {
    const J = G.view, ee = J == null ? void 0 : J.copies, Ee = G.error ? G.error : !J || J.status === "pending-deposit" ? G.txid ? "payment confirming…" : "waiting for your payment" : `${ee.claimed} of ${J.count} claimed${ee.refunding + ee.refunded ? ` · ${ee.refunded} refunded${ee.refunding ? `, ${ee.refunding} on their way` : ""}` : ""}`, ce = ze("li");
    if (ce.append(ze("span", `${G.label || "Batch"} · ${G.count} × ${Pr(BigInt(G.amount))} STX`, "t"), ze("span", Ee, "ppp-mute")), !G.txid && G.depositTo && (!J || J.status === "pending-deposit") && ce.append(Pn("Pay now", () => void Qe($, G.id), "tiny")), (J == null ? void 0 : J.status) === "live" && ee.waiting > 0) {
      ce.append(ze("span", `${he(J.expires)} days left`, "ppp-mute"));
      for (const be of Rm) {
        const Ie = Pn(`+${be}`, () => void Ne($, G.id, be), "tiny");
        Ie.title = `Extend this batch by ${be} days (a signature, no payment)`, Ie.setAttribute("aria-label", `Extend ${G.label || "this batch"} by ${be} days`), Ie.disabled = !!b, ce.append(Ie);
      }
    }
    if (G.codes.length && (J == null ? void 0 : J.status) === "live") {
      const be = we(ie, G);
      ce.append(
        Kr("batch-copy:" + G.id, "Copy all links", () => be.join(`
`), "tiny", e.changed),
        Kr("batch-csv:" + G.id, "Copy as CSV", () => ["copy,link", ...be.map((Ie, ht) => `${ht + 1},${Ie}`)].join(`
`), "tiny", e.changed)
      );
    } else G.codes.length || ce.append(ze("span", "links were made on another device", "ppp-mute"));
    return ce;
  }
  const ue = ze("select");
  ue.setAttribute("aria-label", "Plays in each copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ...uf])].sort((G, ie) => G - ie)) ue.append(Lc(`${$.toLocaleString()} plays`, String($)));
  ue.value = "50";
  const ke = ze("input");
  ke.type = "number", ke.min = "1", ke.max = String(Bc), ke.value = "10", ke.setAttribute("aria-label", "How many copies");
  const Pe = ze("input");
  Pe.maxLength = 40, Pe.placeholder = "A note recipients see, e.g. Launch week (optional)", Pe.setAttribute("aria-label", "Note for recipients");
  const pe = ze("p", "", "ppp-mute");
  function Le($, G, ie) {
    const J = () => P(!0, ue.value, ke.value), ee = () => {
      pe.textContent = ge(J());
    };
    for (const mt of [ue, ke])
      mt.oninput = ee, mt.onchange = ee;
    ee();
    const Ee = () => (Pe.value.trim() || G.title).replace(/[^ -~]/g, "").slice(0, 40), ce = Pn("Sign, pay and make links", () => {
      ve($, J(), Ee(), G.id);
    }, "primary");
    ce.disabled = !!b;
    const be = (mt, Bt) => {
      const Ct = ze("label", mt);
      return Ct.append(Bt), Ct;
    }, Ie = [
      ze("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      be("Plays in each ", ue),
      be("Copies ", ke),
      Pe,
      pe,
      ce
    ];
    e.now() - Je > 3e4 && (Je = e.now(), qt($));
    const ht = M($).filter((mt) => mt.player === G.id);
    if (ht.length) {
      const mt = ze("ul", "", "ppp-gift-list");
      for (const Bt of ht.slice(0, 10)) mt.append(Ae($, Bt, ie));
      Ie.push(mt);
    }
    const et = de($, M($));
    return et && Ie.push(et), b && Ie.push(ze("p", b, "ppp-cyan")), E && Ie.push(ze("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), Ie;
  }
  function ot($) {
    var ee, Ee;
    const G = (ee = $.gate) == null ? void 0 : ee.gifts;
    if (!(G != null && G.enabled) || !G.admin || ["off", "elsewhere", "unsupported"].includes($.step)) return null;
    const ie = e.main(), J = [ze("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!ie)
      J.push(ze("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Pn("Connect Stacks wallet", Xu, "primary"));
    else if (G.admin) {
      const ce = ze("div", "", "ppp-gift-admin"), be = (Bt, Ct) => {
        const dt = ze("label", Bt);
        return dt.append(Ct), dt;
      }, Ie = Ce(ie);
      ce.append(
        ze("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Fe,
        It,
        Mt,
        gt,
        xt,
        Pn("Sign and make player", () => void rt(ie, { title: Fe.value, subtitle: It.value, tracks: Mt.value, cover: gt.value, explicit: xt.value }))
      );
      const ht = Pn("Sign, pay and make links", () => {
        ve(ie, A(), _.value.trim(), ft.value || void 0);
      });
      ht.disabled = !!b;
      const et = ft.value;
      ft.replaceChildren(Lc("No album (starter copies)", ""), ...Ie.map((Bt) => Lc(`${Bt.title} · ${Bt.tracks} songs`, Bt.id))), Ie.some((Bt) => Bt.id === et) && (ft.value = et), Z(), ce.append(
        ze("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${V()} days unless you extend`, "ppp-cyan"),
        be("Album ", ft),
        be("Plays each ", rn),
        be("Copies ", nt),
        _,
        oe,
        ht
      ), e.now() - Je > 3e4 && (Je = e.now(), qt(ie));
      const mt = M(ie);
      if (mt.length) {
        const Bt = ze("ul", "", "ppp-gift-list");
        for (const dt of mt.slice(0, 20)) Bt.append(Ae(ie, dt, ((Ee = $.gate) == null ? void 0 : Ee.radioUrl) ?? null));
        ce.append(Bt);
        const Ct = de(ie, mt);
        Ct && ce.append(Ct);
      }
      ce.append(fe(ie)), J.push(ce);
    }
    return b && J.push(ze("p", b, "ppp-cyan")), E && J.push(ze("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), Q.replaceChildren(...J), Q;
  }
  return { banner: U, funder: se, renderFold: ot, copies: Le, liveGift: i, incomingAlbum: a, incomingStarter: u, setAside: f, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: O };
}
const tB = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function nB(e) {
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
const rB = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function oB(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = rB(o);
    return n.every((a) => i.includes(a));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var a, u;
      return (((a = o.player) == null ? void 0 : a.title) ?? "").localeCompare(((u = i.player) == null ? void 0 : u.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function sB(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Gh = /* @__PURE__ */ new Set(), Zc = (e) => (Gh.add(e), () => {
  Gh.delete(e);
}), Gu = () => {
  for (const e of [...Gh])
    try {
      e();
    } catch {
    }
}, Km = "xtrata:al-thumb:v1:", b0 = "-", Cc = 96, iB = 24 * 1024 * 1024, sr = /* @__PURE__ */ new Map(), Ym = /* @__PURE__ */ new Set(), qh = [];
let bf = !1, Sf;
const Qc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(Km + e);
    window.localStorage.setItem(Km + e, t);
  } catch {
  }
  return null;
};
function S0(e) {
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
          r.width = r.height = Cc, s.fillStyle = "#143a40", s.fillRect(0, 0, Cc, Cc), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, Cc, Cc), t(r.toDataURL("image/jpeg", 0.82));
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
async function aB(e) {
  var u, d, f, l, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((u = t.body) == null ? void 0 : u.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((f = t.body) == null ? void 0 : f.cancel()), "";
  let r = "", s = 0;
  const o = (w) => {
    let v = 0;
    for (; ; ) {
      const x = r.slice(v).search(/<img\b/i);
      if (x < 0)
        return r = w ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const I = v + x, j = r.indexOf(">", I);
      if (j < 0)
        return r = r.slice(I), null;
      const H = r.slice(I, j + 1), L = H.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (L) return L[1].replace(/&amp;/g, "&");
      const D = H.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (D) return "/inscription/" + D[1];
      v = j + 1;
    }
  }, i = (g = (l = t.body) == null ? void 0 : l.getReader) == null ? void 0 : g.call(l);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: w, value: v } = await i.read();
    if (w) break;
    s += v.byteLength, r += a.decode(v, { stream: !0 });
    const x = o(!1);
    if (x)
      return await i.cancel(), x;
    if (s > iB)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function cB() {
  if (!bf) {
    bf = !0;
    try {
      for (; qh.length; ) {
        const e = qh.shift();
        if (!sr.has(e))
          try {
            const t = await aB(e);
            if (t === null) continue;
            if (!t) {
              sr.set(e, ""), Qc(e, b0), Gu();
              continue;
            }
            const n = await S0(t);
            sr.set(e, n), n.startsWith("data:image/jpeg") && Qc(e, n), Gu();
          } catch {
          }
      }
    } finally {
      bf = !1;
    }
  }
}
function vo(e, t) {
  if (t && !sr.get(e) ? (sr.set(e, t), S0(t).then((r) => {
    r !== t && (sr.set(e, r), r.startsWith("data:image/jpeg") && Qc(e, r), Gu());
  })) : t === "" && !sr.has(e) && sr.set(e, ""), sr.has(e)) return sr.get(e);
  const n = Qc(e);
  if (n != null) {
    const r = n === b0 ? "" : n;
    return sr.set(e, r), r;
  }
  return Ym.has(e) || (Ym.add(e), qh.push(e), Sf || (Sf = setTimeout(() => {
    Sf = void 0, cB();
  }, 1200))), "";
}
function Kl(e) {
  if (sr.has(e)) return sr.get(e);
  const t = Qc(e);
  if (t == null) return null;
  const n = t === b0 ? "" : t;
  return sr.set(e, n), n;
}
const xf = /* @__PURE__ */ new Map(), vf = /* @__PURE__ */ new Set();
function Pa(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : xf.has(e) ? xf.get(e) : (vf.has(e) || (vf.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    xf.set(e, t), Gu();
  }).catch(() => {
    vf.delete(e);
  })), "");
}
const Na = 12, lB = 5e3, wr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ba = (e, t, n = "") => {
  const r = wr("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function uB(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", u = "recent", d = !1, f = Na;
  const l = wr("div", "", "ppp-shelf-box");
  Zc(() => e.changed());
  const g = (R) => "xtrata.radio.shelf.pins.v1:" + R, w = (R) => "xtrata.radio.shelf.recent.v1:" + R, v = (R, ne) => {
    try {
      return JSON.parse(e.store.get(R) || "null") ?? ne;
    } catch {
      return ne;
    }
  }, x = (R) => new Set(v(g(R), []).filter((ne) => Number.isSafeInteger(ne))), I = (R) => {
    const ne = v(w(R), {}), re = {};
    for (const [Se, Ce] of Object.entries(ne)) Number.isSafeInteger(Number(Se)) && typeof Ce == "number" && (re[Number(Se)] = Ce);
    return re;
  };
  async function j(R) {
    if (!s) {
      s = !0, o = !1;
      try {
        const ne = [];
        let re = 0, Se = 0;
        for (let Ce = 0; Ce < lB / 100 + 1; Ce++) {
          const rt = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(R)}&after=${re}&limit=100`);
          if (ne.push(...nB(rt == null ? void 0 : rt.shelf)), Se = Number(rt == null ? void 0 : rt.total) || ne.length, !(rt != null && rt.next) || !Number.isSafeInteger(rt.next)) break;
          re = rt.next;
        }
        R === t && (n = ne, r = Se, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const H = () => {
    i = -1 / 0;
  }, L = wr("input");
  L.type = "search", L.placeholder = "Search title, artist or #", L.setAttribute("aria-label", "Search your albums"), L.oninput = () => {
    a = L.value, f = Na, e.changed();
  };
  const D = wr("select");
  D.setAttribute("aria-label", "Sort albums");
  for (const R of tB) {
    const ne = document.createElement("option");
    ne.value = R.value, ne.textContent = R.label, D.append(ne);
  }
  D.onchange = () => {
    u = D.value, f = Na, e.changed();
  };
  const O = Ba("", () => {
    d = !d, f = Na, e.changed();
  }, "tiny"), U = wr("div", "", "ppp-shelf-tools");
  U.append(L, D, O);
  const se = wr("div"), Q = wr("div");
  function W(R) {
    const ne = R.step === "off" || R.step === "elsewhere" ? void 0 : R.root;
    if (ne !== t && (t = ne, n = [], r = 0, i = -1 / 0, f = Na), !ne || R.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && j(ne), !n.length)
      return o ? (Q.replaceChildren(wr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Ba("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), l.replaceChildren(Q), l) : null;
    const re = x(ne), Se = I(ne), Ce = oB(n.filter((N) => {
      var M;
      return !((M = e.archived) != null && M.call(e, N.player.id));
    }), { query: a, sort: u, pinnedOnly: d, pins: re, recents: Se });
    L.value !== a && (L.value = a), D.value = u, O.textContent = d ? "★ Pinned only" : "☆ Pinned only", O.setAttribute("aria-pressed", String(d));
    const rt = [];
    if (R.slot > 0 && rt.push(Ba("← My player", () => e.open(0), "quiet")), !Ce.length) rt.push(wr("p", "No album matches that.", "ppp-mute"));
    else {
      const N = wr("ul", "", "ppp-shelf-list");
      for (const M of Ce.slice(0, f)) {
        const le = wr("li", "", M.slot === R.slot ? "now" : ""), _e = re.has(M.slot), Be = Ba(_e ? "★" : "☆", () => {
          const P = new Set(re);
          _e ? P.delete(M.slot) : P.add(M.slot), e.store.set(g(ne), JSON.stringify([...P])), e.changed();
        }, "tiny");
        Be.setAttribute("aria-label", _e ? `Unpin ${M.player.title}` : `Pin ${M.player.title}`);
        const Je = [M.player.subtitle, `${Or(M.player).length} ${Or(M.player).length === 1 ? "song" : "songs"}`, M.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), qt = M.slot === R.slot, Qe = Ba(qt ? "Playing" : "Select", () => {
          e.store.set(w(ne), JSON.stringify(sB({ ...Se, [M.slot]: e.now() }))), e.open(M.slot);
        }, qt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        Qe.disabled = qt, Qe.setAttribute("aria-label", qt ? `${M.player.title}, playing now` : `Open ${M.player.title}`);
        const ve = Or(M.player)[0], Ne = M.player.cover ?? (ve == null ? void 0 : ve.id), he = Ne ? vo(String(Ne)) : "", de = wr("span", "", "ppp-shelf-art");
        if (he) {
          const P = document.createElement("img");
          P.src = he, P.alt = "", P.decoding = "async", de.append(P);
        } else de.textContent = "💿";
        const A = wr("span", "", "ppp-shelf-txt");
        A.append(wr("span", M.player.title, "t"), wr("span", Je, "ppp-mute")), le.append(Be, de, A, Qe), N.append(le);
      }
      rt.push(N), Ce.length > f && rt.push(Ba(`Show more (${Ce.length - f} left)`, () => {
        f += Na, e.changed();
      }, "quiet"));
    }
    return o && rt.push(wr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), se.replaceChildren(...rt), l.firstChild !== U && l.replaceChildren(U, se), l;
  }
  return { render: W, invalidate: H, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const R = I(t), ne = [...n].filter((re) => re.player).sort((re, Se) => (R[Se.slot] ?? 0) - (R[re.slot] ?? 0) || Se.slot - re.slot)[0];
    return ne ? { slot: ne.slot, title: ne.player.title } : null;
  }, all: () => n };
}
const Wm = "http://www.w3.org/2000/svg", dB = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function qu(e = "", t = !1) {
  const n = document.createElementNS(Wm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of dB) {
    const o = document.createElementNS(Wm, "path");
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
}, F2 = (e) => e.toLocaleString(), Jm = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, fB = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function Ku(e, t) {
  const n = jt("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = jt("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(jt("i", "", s < t ? "✓" : String(s + 1)), jt("span", "", r)), n.append(o);
  }), n;
}
function hB() {
  const e = jt("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(jt("span", "tier-disc__mark", "?")), e;
}
const rr = {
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
}, pB = (e) => e ? `Disc ${e} is yours` : rr.gift.title, gB = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${F2(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", yB = (e) => e ? `${F2(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Zm(e, t = !1) {
  const n = jt("div", "al-now" + (t ? " al-now--big" : "")), r = jt("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = jt("div", "al-now__t");
  s.append(jt("b", "", e.title || "Playing now"), jt("span", "", e.artist));
  const o = jt("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(jt("s"), jt("s"), jt("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const mB = (e) => e ? `You got a ${e.name} player` : rr.landed.title;
function wB(e, t = !0) {
  const n = jt("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(jt("span", "tier-disc__mark", e.mark)), n;
}
function bB(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var f, l;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = jt("header", "al-top"), i = jt("a", "al-brand");
      i.href = "/radio", i.append(qu("al-logo"), jt("span", "", "Xtrata "), jt("b", "", "Music")), o.append(i);
      const a = jt("div", "al-body al-body--welcome"), u = jt("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        u.append(jt("p", "al-welcome-wait", rr.checking));
      else {
        const g = fB(d);
        g >= 0 && u.append(Ku(d === "new" ? Jm.fresh : Jm.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? u.append(wB(r.tier)) : d === "gift" || d === "arriving" ? u.append(hB()) : d === "new" && u.append(qu("al-hero-mark"));
        const w = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (u.append(jt("h1", "", d === "landed" ? mB(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? pB(r.spot) : v ? rr.installedNew.title : rr[d].title)), w && d === "arriving" ? u.append(Zm(w, !0)) : u.append(jt("p", "", d === "gift" ? gB(r.plays, r.from, r.mystery) : d === "landed" ? yB(r.plays) : v ? rr.installedNew.body : rr[d].body)), w && d !== "arriving" && u.append(Zm(w)), r.status.length) {
          const x = jt("div", "al-status");
          x.setAttribute("role", "status"), x.append(...r.status), u.append(x);
        }
        if (r.asking) u.append(jt("p", "al-hint al-hint--ask", rr.asking));
        else if (d === "back" && r.claimNew) {
          const x = rr.backClaim;
          u.append(jt("p", "al-hint", x.body)), r.canStart && r.replaceOld ? u.append(Jn("al-primary", x.replace, r.replaceOld, r.busy), jt("p", "al-hint", x.replaceHint), Jn("al-link", x.both, r.claimNew, r.busy), Jn("al-link", x.unlock, r.unlock, r.busy)) : r.canStart && u.append(Jn("al-primary", x.primary, r.claimNew, r.busy), jt("p", "al-hint", x.hint), Jn("al-link", x.unlock, r.unlock, r.busy)), u.append(Jn("al-link", rr.back.full, r.full));
        } else if (d === "gift") {
          const x = rr.gift;
          if (r.canStart) {
            const I = Jn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? x.play : x.primary, r.start, r.busy);
            u.append(I, jt("p", "al-hint", x.hint));
          }
          r.canStart ? u.append(Jn("al-link", x.returning, r.returning, r.busy)) : u.append(Jn("al-link", x.full, r.full));
        } else if (d === "new" && r.installed) {
          const x = rr.installedNew;
          r.canStart && u.append(Jn("al-primary", x.primary, r.returning, r.busy), jt("p", "al-hint", x.hint), Jn("al-link", x.fresh, r.start, r.busy)), u.append(Jn("al-link", rr.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const x = rr[d];
          r.canStart && u.append(Jn("al-primary", x.primary, d === "back" ? r.unlock : r.start, r.busy), jt("p", "al-hint", x.hint)), r.canStart && u.append(Jn("al-link", x.returning, r.returning, r.busy)), u.append(Jn("al-link", x.full, r.full));
        } else if (d === "landed") {
          if (u.append(Jn("al-primary", (f = r.now) != null && f.playing ? rr.landed.playing : rr.landed.primary, r.full)), (l = r.albums) != null && l.length && !r.now) {
            u.append(jt("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const x of r.albums) {
              const I = Jn("al-album", "", x.run);
              if (x.cover) {
                const H = jt("img", "al-album__art");
                H.src = x.cover, H.alt = "", I.classList.add("al-album--art"), I.append(H);
              }
              const j = jt("span", "al-album__t");
              j.append(jt("b", "", x.title), jt("span", "", x.by)), I.append(j), u.append(I);
            }
          }
        } else d === "empty" && u.append(Jn("al-primary", rr.empty.primary, r.restock), Jn("al-link", rr.empty.full, r.full));
      }
      a.append(u), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const SB = 20, xB = ["Album", "Passkey", "Listen"], cr = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Hn = {
  grid: cr('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: cr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: cr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: cr('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: cr('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: cr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: cr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: cr('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: cr('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: cr('<path d="M6 9l6 6 6-6"/>', 18),
  right: cr('<path d="M9 6l6 6-6 6"/>', 16),
  close: cr('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: cr('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: cr('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: cr('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: cr('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: cr('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function Me(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const mr = (e, ...t) => Me("button", { type: "button", ...e }, ...t), Yl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Tc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, vB = { music: "My music", device: "This device", gifts: "Albums (admin)" }, kB = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Qm(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function u(b) {
    var Y, R, ne;
    if (!b || !Number.isSafeInteger(b)) return "";
    const E = (ne = (R = (Y = t.radio()) == null ? void 0 : Y.getState) == null ? void 0 : R.call(Y)) == null ? void 0 : ne.albumCover;
    return E != null && E.url && Number(E.tokenId) === b ? E.url : Pa(b);
  }
  Zc(() => W());
  function d(b) {
    var Y;
    o = b, b ? a.dataset.sheet = b : delete a.dataset.sheet;
    const E = document.querySelector(".side");
    if (b && b !== "more") {
      for (const re of kB[b]) {
        const Se = E == null ? void 0 : E.querySelector(re);
        Se && (Se.open = !0);
      }
      const R = document.getElementById("sheetTitle");
      R && (R.textContent = vB[b]);
      const ne = document.getElementById("sheetExtra");
      ne && ne.replaceChildren(...b === "music" ? [l()] : []), (Y = E == null ? void 0 : E.scrollTo) == null || Y.call(E, { top: 0 });
    }
    W();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const l = () => mr(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    Me("span", { class: "al-row-i", html: Hn.radio }),
    Me("span", { class: "al-row-t" }, Me("b", {}, "Xtrata Radio"), Me("small", {}, "Every song on-chain · FM, liked, all")),
    Me("span", { class: "al-row-go", html: Hn.right })
  );
  let g = null, w = !1;
  const v = () => {
    var E;
    const b = t.radio();
    w || !(b != null && b.subscribe) || (w = !0, b.subscribe((Y) => {
      g = Y, (s == null ? void 0 : s.mode) === "open" && W();
    }), g = ((E = b.getState) == null ? void 0 : E.call(b)) ?? null);
  };
  r || setInterval(() => {
    var R, ne;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const b = (ne = (R = t.radio()) == null ? void 0 : R.getPosition) == null ? void 0 : ne.call(R), E = e.querySelector(".al-bar > i"), Y = e.querySelectorAll(".al-times span");
    !b || !E || (E.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", Y.length === 2 && (Y[0].textContent = Yl(b.current || 0), Y[1].textContent = b.duration ? Yl(b.duration) : "–:––"));
  }, 500);
  let x = "", I = null;
  function j(b, E, Y = {}) {
    const R = Y.song || u(b.cover), re = [R ? Me("img", { src: R, alt: Y.song ? "Song artwork" : `${b.title} cover` }) : Me("div", { class: "al-cover-fallback" }, Me("b", {}, b.title), b.subtitle ? Me("span", {}, b.subtitle) : null), Y.paused ? Me("span", { class: "al-paused" }, Me("i", { html: Hn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Se = "al-cover" + (E ? "" : " al-cover--small") + (Y.paused ? " is-paused" : "");
    return Y.flip ? (re.push(Me("span", { class: "al-flip", "aria-hidden": "true", html: Hn.flip })), mr({ class: Se + " is-flippable", "aria-label": Y.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: Y.flip }, ...re)) : Me("div", { class: Se }, ...re);
  }
  function H(b) {
    return b.plays === null || b.plays === void 0 ? Me("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? Me("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : Me("span", { class: "al-chip" + (b.plays <= SB ? " al-chip--low" : "") }, `${Tc(b.plays, "play", "plays")} left`);
  }
  function L(b) {
    const E = b.player, Y = E.tracks.filter((ne) => !ne.hidden), R = [];
    return b.step !== void 0 && R.push(Ku(xB, b.step)), b.mode === "arrive" && b.from && R.push(Me("p", { class: "al-from" }, Me("span", { html: Hn.gift }), Me("span", {}, Me("b", {}, b.from), " sent you an album"))), R.push(j(E, !0)), R.push(Me(
      "div",
      { class: "al-intro" },
      Me("h1", {}, E.title),
      E.subtitle ? Me("p", { class: "al-artist" }, E.subtitle) : null,
      Y.length ? Me("p", { class: "al-songline" }, Y.map((ne) => ne.title || `#${ne.id}`).join(" · ")) : null,
      Me("span", { class: "al-chip" }, [Tc(Y.length, "song", "songs"), b.offered ? Tc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && R.push(Me("div", { class: "al-status", role: "status" }, ...b.status)), R.push(Me("div", { class: "al-grow" })), b.asking ? R.push(Me("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && R.push(mr({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, Me("span", { html: Hn.playSmall }), b.primary.label)), b.hint && !b.asking && R.push(Me("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && R.push(mr({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), R;
  }
  function D(b, E) {
    const { songs: Y, current: R, started: ne, own: re, out: Se, waiting: Ce } = E, rt = b.player, N = t.radio(), M = [];
    M.push(Me("div", { class: "al-listhead" }, Me("span", {}, Me("b", {}, rt.title), ` · ${Tc(Y.length, "song", "songs")}`), H(b)));
    const le = u(rt.cover), _e = "album:" + rt.cover;
    le && !sr.has(_e) && (sr.set(_e, le), S0(le).then((Je) => {
      Je !== le && (sr.set(_e, Je), W());
    }));
    const Be = le ? sr.get(_e) || le : "";
    return M.push(Me("ol", { class: "al-tracks" }, ...Y.map((Je, qt) => {
      const Qe = String(Je.id) === R, ve = vo(String(Je.id), Qe && ne ? re : void 0);
      return Me("li", {}, mr(
        { class: "al-track" + (Qe ? " is-on" : ""), "aria-label": `Play ${Je.title || "#" + Je.id}`, "aria-current": Qe ? "true" : void 0, disabled: Se || Ce, onClick: () => {
          var Ne;
          return (Ne = N == null ? void 0 : N.playToken) == null ? void 0 : Ne.call(N, Je.id);
        } },
        Me(
          "span",
          { class: "al-th" + (ve ? "" : " is-blank") },
          ve ? Me("img", { src: ve, alt: "", decoding: "async" }) : Be ? Me("img", { src: Be, alt: "", decoding: "async" }) : null,
          ve ? null : Me("span", { class: "al-n" }, String(qt + 1)),
          Qe ? Me("span", { class: "al-eq", html: Hn.eq }) : null
        ),
        Me("span", { class: "al-tt" }, Je.title || `#${Je.id}`, Je.explicit ? Me("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), M;
  }
  function O(b) {
    var ve;
    const E = b.player, Y = E.tracks.filter((Ne) => !Ne.hidden), R = t.radio(), ne = g == null ? void 0 : g.nowPlaying, re = ne && E.tracks.some((Ne) => String(Ne.id) === String(ne.tokenId)) ? String(ne.tokenId) : null, Se = re ? E.tracks.find((Ne) => String(Ne.id) === re) : null, Ce = b.plays === 0 && !b.playsComing, rt = !!b.playsComing && !b.plays, N = !!(g != null && g.playing) && !!re, M = g == null ? void 0 : g.heart, le = re ? (ve = R == null ? void 0 : R.getPosition) == null ? void 0 : ve.call(R) : null;
    re && (N || ((le == null ? void 0 : le.current) ?? 0) > 0.5) && (x = E.id);
    const _e = !!re && x === E.id;
    I && I !== re && (I = null);
    const Be = _e ? String((ne == null ? void 0 : ne.cover) || "") : "", Je = !!Be && I === re, Qe = [j(E, !Ce, { song: Je ? "" : Be, paused: _e && !N, flip: Be ? () => {
      I = I === re ? null : re, W();
    } : void 0, flipped: Je })];
    if (Qe.push(Me(
      "div",
      { class: "al-now" },
      Me(
        "div",
        { class: "al-now-t" },
        Me("div", { class: "al-song" }, Se ? Se.title || (ne == null ? void 0 : ne.title) || `#${Se.id}` : E.title),
        Me("div", { class: "al-artist" }, Se ? Se.artist || (ne == null ? void 0 : ne.artist) || E.subtitle : E.subtitle || "Press play")
      ),
      re ? mr({ class: "al-icon" + (M != null && M.liked ? " is-on" : ""), "aria-label": M != null && M.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(M != null && M.liked)), disabled: !!(M != null && M.pending) || !!(M != null && M.locked) || rt, onClick: () => {
        var Ne;
        return (Ne = R == null ? void 0 : R.toggleLike) == null ? void 0 : Ne.call(R);
      }, html: M != null && M.liked ? Hn.heartOn : Hn.heart }) : null
    )), Ce)
      Qe.push(Me(
        "div",
        { class: "al-out" },
        Me("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        Me("p", { class: "al-out-t" }, "You've played this album out"),
        Me("p", { class: "al-out-s" }, "Add plays to keep listening."),
        U(b, !0)
      ));
    else {
      const Ne = le != null && le.duration ? Math.min(100, le.current / le.duration * 100) : 0;
      Qe.push(Me(
        "div",
        { class: "al-prog" },
        Me("div", { class: "al-bar" }, Me("i", { style: `width: ${Ne}%` })),
        Me("div", { class: "al-times" }, Me("span", {}, Yl((le == null ? void 0 : le.current) || 0)), Me("span", {}, le != null && le.duration ? Yl(le.duration) : "–:––"))
      ));
    }
    return Qe.push(Me(
      "div",
      { class: "al-ctl" + (Ce || rt ? " is-off" : "") },
      mr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Ce || rt, onClick: () => {
        var Ne;
        return (Ne = R == null ? void 0 : R.prev) == null ? void 0 : Ne.call(R);
      }, html: Hn.prev }),
      mr({ class: "al-play", "aria-label": N ? "Pause" : "Play", disabled: Ce || rt, onClick: () => {
        var Ne;
        return (Ne = R == null ? void 0 : R.playPause) == null ? void 0 : Ne.call(R);
      }, html: N ? Hn.pause : Hn.play }),
      mr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Ce || rt, onClick: () => {
        var Ne;
        return (Ne = R == null ? void 0 : R.next) == null ? void 0 : Ne.call(R);
      }, html: Hn.next })
    )), b.status.length && Qe.push(Me("div", { class: "al-status", role: "status" }, ...b.status)), Qe.push(...D(b, { songs: Y, current: re, started: _e, own: Be, out: Ce, waiting: rt })), Qe.push(Me("div", { class: "al-grow" })), Qe.push(mr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      Me("span", {}, "More ", Me("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      Me("span", { html: Hn.down })
    )), Qe;
  }
  function U(b, E) {
    const Y = Me("div", { class: "al-topups" + (E ? " al-topups--primary" : "") }), R = E ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const ne of R) {
      const re = b.myPlays !== void 0 && b.myPlays >= ne && !b.playsComing && !b.busy;
      Y.append(mr({ class: "al-topup", disabled: !re, onClick: () => t.topUp(ne) }, E ? `Add ${ne.toLocaleString()} plays` : `+${ne.toLocaleString()}`));
    }
    return E && Y.append(mr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), Y;
  }
  function se(b) {
    const E = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), Y = Me(
      "div",
      { class: "al-card" },
      Me("div", { class: "al-card-h" }, Me("b", {}, `Add plays to ${b.player.title}`), Me("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      U(b, !1),
      Me("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : E ? `Moved from My player · ${Tc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !E && !b.playsComing && b.myPlays !== void 0 ? mr({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), R = (re, Se, Ce, rt) => mr(
      { class: "al-row", onClick: rt },
      Me("span", { class: "al-row-i", html: re }),
      Me("span", { class: "al-row-t" }, Me("b", {}, Se), Me("small", {}, Ce)),
      Me("span", { class: "al-row-go", html: Hn.right })
    ), ne = Me(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      R(Hn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, W();
      }),
      i ? Me("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return Me(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      Me("div", { class: "al-sheet-h" }, Me("b", {}, "More"), mr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Hn.close })),
      b.mode === "open" ? Y : null,
      Me(
        "div",
        { class: "al-rows" },
        R(Hn.grid, "My music", "Your albums and the radio", () => d("music")),
        R(Hn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        b.canMake ? R(Hn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        R(Hn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        ne
      )
    );
  }
  function Q(b) {
    var Ce, rt;
    const E = b.player, Y = g == null ? void 0 : g.nowPlaying, R = Y && E.tracks.some((N) => String(N.id) === String(Y.tokenId)) ? String(Y.tokenId) : null, ne = !!(g != null && g.playing) && !!R, re = R ? (rt = (Ce = t.radio()) == null ? void 0 : Ce.getPosition) == null ? void 0 : rt.call(Ce) : null;
    R && (ne || ((re == null ? void 0 : re.current) ?? 0) > 0.5) && (x = E.id);
    const Se = !!R && x === E.id;
    return D(b, {
      songs: E.tracks.filter((N) => !N.hidden),
      current: R,
      started: Se,
      own: Se ? String((Y == null ? void 0 : Y.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function W() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      v(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...Q(b));
      return;
    }
    if (!b) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    v(), e.hidden = !1;
    const E = Me(
      "header",
      { class: "al-top" },
      Me("a", { class: "al-brand", href: "/radio" }, qu("al-logo"), "Xtrata ", Me("b", {}, "Music")),
      b.mode === "open" ? mr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Hn.grid }) : null
    ), Y = Me("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? O(b) : L(b));
    e.replaceChildren(E, Y, ...o === "more" ? [Me("div", { class: "al-scrim", onClick: () => d("") }), se(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, W();
        return;
      }
      const E = !!s;
      s = b, !b && (E || o) && (o = "", delete a.dataset.sheet), b ? a.dataset.view = "album" : delete a.dataset.view, b != null && b.asking ? a.dataset.asking = "1" : delete a.dataset.asking, W();
    },
    sheet: () => o,
    setSheet: d
  };
}
const AB = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", EB = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${AB}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, $B = (e) => EB("source|audio", e), IB = 48 * 1024 * 1024;
function LB(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function CB(e) {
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
  async function u(f, l, g = 0) {
    var L, D, O;
    const w = "/inscription/" + f, v = await t(w, { signal: l }), x = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((L = v.body) == null ? void 0 : L.cancel()), new Error("not found");
    if (x.startsWith("audio/"))
      return await ((D = v.body) == null ? void 0 : D.cancel()), w;
    if (!x.includes("text/html"))
      throw await ((O = v.body) == null ? void 0 : O.cancel()), new Error("not a song");
    const I = await v.text();
    if (I.length > IB) throw new Error("too large");
    const j = I.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (j) return LB(j[1].replace(/&amp;/g, "&"));
    const H = g === 0 ? $B(I) : null;
    if (H) return u(Number(H), l, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var g;
    a();
    const l = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const w = await u(f, l.signal);
      if (l.signal.aborted) {
        w.startsWith("blob:") && URL.revokeObjectURL(w);
        return;
      }
      if (s = w, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          a(), i({ id: v, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = w, await r.play(), l.signal.aborted) return;
      i({ id: f, state: "playing" });
    } catch {
      if (l.signal.aborted) return;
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
const TB = ["Earned", "Claim", "Yours"], NB = ["Connect", "Link", "Name"], dn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, nr = (e, t, n, r = !1) => {
  const s = dn("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, ew = (e, t, n, r = !1) => {
  const s = nr("al-album", "", n, r), o = dn("span", "al-album__t");
  return o.append(dn("b", "", e), dn("span", "", t)), s.append(o), s;
}, BB = (e) => `No. ${String(e).padStart(4, "0")}`, _B = (e) => e.main ? e.linked ? 2 : 1 : 0;
function MB(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = dn("div", "aw-art");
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
      const u = dn("header", "al-top"), d = dn("a", "al-brand");
      d.href = "/radio", d.append(qu("al-logo"), dn("span", "", "Xtrata "), dn("b", "", "Music")), u.append(d);
      const f = dn("div", "al-welcome"), l = i.screen, g = i.tier.name, w = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(l === "have" ? Ku(NB, _B(i)) : Ku(TB, l === "making" ? 2 : l === "yours" ? 3 : 1)), l === "making") {
        const H = dn("div", "tier-disc tier-disc--mid");
        H.dataset.tier = i.tier.id, H.append(dn("span", "tier-disc__mark", i.tier.mark)), f.append(H);
      } else if (l !== "have" && l !== "get") {
        const H = o(i);
        H.classList.toggle("aw-art--small", l === "name"), f.append(H);
      }
      const v = l === "ready" ? `Your ${g} record is ready` : l === "name" ? "Put your name on it?" : l === "have" ? "Use the name in your wallet" : l === "get" ? "Get a .btc name" : l === "making" ? "Making your record" : "It’s yours";
      f.append(dn("h1", "", v));
      const x = (H, L = "") => f.append(dn("p", L, H)), I = [];
      if (l === "ready")
        x(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), I.push(nr("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), dn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), nr("al-link", "Later", i.later));
      else if (l === "name")
        w ? (x(`Your record will carry ${w} beside your player’s address.`), I.push(nr("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy), nr("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (x("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), I.push(
          ew("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          ew("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          nr("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (x("Could not check for a .btc name just now.", "ppp-warn"), I.push(nr("al-primary", "Check again", i.refresh, i.busy), nr("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), I.push(dn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), I.push(nr("al-link", "Later", i.later));
      else if (l === "have")
        i.main ? !i.linked && i.canLink ? (x(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), I.push(nr("al-primary", "Link my player", i.link, i.busy))) : i.linked ? w ? (x(`Found it: ${w}. It goes on your plaque beside your player’s address.`), I.push(nr("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy))) : (x(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), I.push(nr("al-primary", "Check again", i.refresh, i.busy))) : (x(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), I.push(nr("al-primary", "Show me how", () => i.go("get"), i.busy))) : (x("Connect the Leather or Xverse wallet that holds your .btc name."), I.push(nr("al-primary", "Connect my wallet", i.connect, i.busy))), I.push(nr("al-link", "Back", () => i.go("name")));
      else if (l === "get") {
        const H = dn("ol", "aw-steps"), L = dn("li");
        L.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const D = dn("a", "", "Open BNS One ↗");
        D.href = "https://bns.one", D.target = "_blank", D.rel = "noopener", L.append(D);
        const O = dn("li");
        O.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", dn("span", "ppp-addr-full", i.player), i.copyAddress());
        const U = dn("li", "", "Check again, and your name shows on the preview before you claim.");
        H.append(L, O, U), f.append(H), I.push(nr("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), nr("al-link", "Back", () => i.go("name")));
      } else if (l === "making") {
        if (x("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const H = dn("p", "al-hint"), L = dn("a", "", "See the claim on-chain ↗");
          L.href = i.claimLink, L.target = "_blank", L.rel = "noopener", H.append(L), f.append(H);
        }
      } else if (x(`${g} record ${BB(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), I.push(nr("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const H = dn("a", "al-link", "Open it full screen ↗");
        H.href = `/i/${i.inscription}`, H.target = "_blank", H.rel = "noopener", I.push(H);
      }
      if (i.status.length) {
        const H = dn("div", "al-status");
        H.setAttribute("role", "status"), H.append(...i.status), f.append(H);
      }
      i.asking ? f.append(dn("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...I);
      const j = dn("div", "al-body al-body--welcome");
      j.append(f), e.hidden = !1, e.replaceChildren(u, j);
    }
  };
}
const kf = (e) => {
  var t;
  return ((t = e.compilation) == null ? void 0 : t.primary) ?? e.artist;
}, je = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, In = (e, t, n = "") => {
  const r = je("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Wl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), tw = (e) => {
  const t = Or(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function Jl(e, t, n = "", r = "") {
  const s = je("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(je("span", t)), s;
}
const Af = (e) => !!e && hu(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function PB(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const k = new URLSearchParams(location.search).get("release");
      return hu(k) ? k : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const u = (k) => "xtrata.radio.releases.shelf.v1:" + k;
  let d = null;
  const f = (k) => "xtrata.radio.rack.archived.v1:" + k;
  let l = null;
  const g = (k, C, q) => {
    const te = Array.isArray(C) ? C.filter(hu) : [];
    l = { for: k, ids: new Set(te) }, q && e.store.set(f(k), te.length ? JSON.stringify(te) : null);
  }, w = () => {
    const k = e.player().address;
    if (!k) return /* @__PURE__ */ new Set();
    if ((l == null ? void 0 : l.for) !== k)
      try {
        g(k, JSON.parse(e.store.get(f(k)) || "[]"), !1);
      } catch {
        g(k, [], !1);
      }
    return l.ids;
  };
  let v = !1, x = -1 / 0;
  const I = (k, C, q) => {
    const te = Array.isArray(C) ? C.filter(Af).map((fe) => ({ ...fe, hidden: !!fe.hidden })) : [];
    d = { for: k, albums: te, fresh: q }, q && e.store.set(u(k), JSON.stringify(te));
  }, j = (k) => {
    try {
      I(k, JSON.parse(e.store.get(u(k)) || "[]"), !1);
    } catch {
      I(k, [], !1);
    }
  }, H = () => {
    const k = e.player().address;
    return k && (d == null ? void 0 : d.for) === k ? d.albums : [];
  };
  async function L(k, C = "", q) {
    const te = e.player();
    if (!te.address || !te.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (v) return !1;
    v = !0, o = "", e.changed();
    try {
      const fe = await e.signShelf(k, C), Ae = await e.json("/radio/release/shelf", Wl(q ? { ...fe, fund: q } : fe));
      return I(te.address, Ae == null ? void 0 : Ae.albums, !0), Array.isArray(Ae == null ? void 0 : Ae.archived) && g(te.address, Ae.archived, !0), O(Ae == null ? void 0 : Ae.pay) ? se(te.address, Ae.pay) : k === "add" && se(te.address, null, C), !0;
    } catch (fe) {
      return k !== "list" && (o = fe.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, e.changed();
    }
  }
  const D = (k) => "xtrata.radio.releases.orders.v1:" + k, O = (k) => !!k && /^[0-9a-f]{16}$/.test(k.order) && hu(k.release) && typeof k.to == "string" && /^\d{1,12}$/.test(k.amount) && typeof k.memo == "string", U = (k) => {
    if (!k) return {};
    try {
      const C = JSON.parse(e.store.get(D(k)) || "{}");
      return C && typeof C == "object" ? Object.fromEntries(Object.entries(C).filter(([, q]) => O(q))) : {};
    } catch {
      return {};
    }
  };
  function se(k, C, q = (C == null ? void 0 : C.release) ?? "") {
    var fe;
    const te = U(k);
    C ? te[C.release] = { ...((fe = te[C.release]) == null ? void 0 : fe.order) === C.order ? te[C.release] : {}, ...C } : delete te[q], e.store.set(D(k), Object.keys(te).length ? JSON.stringify(te) : null);
  }
  const Q = /* @__PURE__ */ new Set(), W = /* @__PURE__ */ new Map();
  async function b(k, C, q = !1) {
    var te, fe, Ae;
    if (!Q.has(C.order)) {
      Q.add(C.order), W.set(C.order, e.now()), q && (o = "", e.changed());
      try {
        const ue = await e.json("/radio/release/paid", Wl({ order: C.order, ...C.txid ? { txid: C.txid } : {} }));
        (ue == null ? void 0 : ue.status) === "paid" ? (se(k, null, C.release), (C.split || (te = C.shares) != null && te.plays && C.shares.plays !== "0") && ((fe = e.albumArrived) == null || fe.call(e)), ((Ae = a == null ? void 0 : a.view) == null ? void 0 : Ae.id) === C.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", Q.delete(C.order), (d == null ? void 0 : d.for) === k && (d.fresh = !1), e.player().unlocked && await L("list")) : (O(ue) && se(k, { ...C, ...ue }), q && (ue == null ? void 0 : ue.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (ue) {
        /did not go through|does not pay this order/.test(ue.message || "") && se(k, { ...C, txid: void 0, status: "pending" }), (q || C.txid) && (o = ue.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        Q.delete(C.order), e.changed();
      }
    }
  }
  async function E(k, C, q) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if ((q.split || q.shares) && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const te = q.split || q.shares ? await e.paySplit(k, q) : await e.pay(k, q.to, BigInt(q.amount), q.memo), fe = { ...q, txid: te || void 0, status: "confirming" };
        se(C, fe), s = "", b(C, fe);
      } catch (te) {
        o = /cancel/i.test(te.message || "") ? "Payment cancelled. Nothing was sent." : te.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function Y(k, C, q) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const te = await e.playerPay.pay(C, q), fe = { ...C, txid: te || void 0, status: "confirming" };
        se(k, fe), s = "", b(k, fe);
      } catch (te) {
        o = /cancel/i.test(te.message || "") ? "Payment cancelled. Nothing was paid." : te.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function R(k) {
    const C = e.player();
    if (Se(k) > 0n) {
      if (!await Ce(k) || !C.address) return;
    } else if (!await L("add", k.id) || !C.address) return;
    const q = U(C.address)[k.id];
    q && await Y(C.address, q, k.title);
  }
  const ne = (k, C) => {
    const q = e.playerPay;
    if (!(q != null && q.can())) return null;
    const te = q.balance(), fe = k + q.fee(C);
    return te === void 0 ? { ok: !0 } : te >= fe ? { ok: !0 } : { ok: !1, has: te, needs: fe };
  };
  async function re(k) {
    const C = e.player();
    if (Se(k) > 0n) {
      if (!await Ce(k) || !C.address) return;
    } else if (!await L("add", k.id) || !C.address) return;
    const q = U(C.address)[k.id], te = e.main();
    q && te && await E(te, C.address, q);
  }
  const Se = (k) => {
    var q, te;
    const C = (te = (q = k.edition) == null ? void 0 : q.terms) == null ? void 0 : te.plays;
    return C && /^\d{1,12}$/.test(C) ? BigInt(C) : 0n;
  };
  async function Ce(k) {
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
    for (let te = 0; te < 5; te++, q++) {
      let fe;
      try {
        fe = await e.album.bind(q);
      } catch (Ae) {
        return o = Ae.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await L("add", k.id, fe)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function rt() {
    if (r || (r = !0, e.json("/radio/release/config").then((C) => {
      t = (C == null ? void 0 : C.enabled) === !0, n = { copies: t && (C == null ? void 0 : C.copies) === !0, sales: t && (C == null ? void 0 : C.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const C = a;
      C.error = "", e.json("/radio/release/view?id=" + C.id).then(
        (q) => {
          Af(q) ? (C.view = q, delete C.error) : C.error = "This release could not be read.";
        },
        (q) => {
          C.error = q.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const k = e.player();
    if (k.address) {
      (d == null ? void 0 : d.for) !== k.address && j(k.address), k.unlocked && !(d != null && d.fresh) && !v && e.now() - x > 6e4 && (x = e.now(), L("list"));
      for (const C of Object.values(U(k.address)))
        if ((C.txid || C.status === "confirming") && !Q.has(C.order) && e.now() - (W.get(C.order) ?? -1 / 0) > 2e4) {
          const q = k.address;
          b(q, C).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const N = () => t ? H().filter((k) => !k.hidden) : [];
  function M(k, C) {
    const q = je("ol", "", "ppp-rel-songs");
    return k.forEach((te, fe) => {
      const Ae = je("li");
      Ae.append(Jl(e.art.song(te.id, !0) || "", String(fe + 1), C), je("span", te.title)), q.append(Ae);
    }), q;
  }
  function le() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [je("p", `♫ ${a.error}`, "ppp-warn")] : [je("p", "♫ Opening this release…", "ppp-mute")];
    const k = a.view, C = je("div", "", "ppp-release-in"), q = je("p", "", "ppp-release-in__h"), te = BigInt(/^\d{1,12}$/.test(k.price ?? "") ? k.price : "0");
    q.append(je("b", k.title), je("span", `${k.subtitle || e.who(kf(k))} · ${tw(k)}${te > 0n ? ` · ${Vr(te)} STX` : ""}`));
    const fe = Or(k), Ae = e.art.cover(k.cover) || (k.cover ? "" : fe[0] && e.art.song(fe[0].id, !0) || ""), ue = je("div", "", "ppp-rel-top");
    ue.append(Jl(Ae, "💿", "", "is-cover"), q), C.append(ue, M(fe.map((pe) => ({ id: pe.id, title: pe.title || `#${pe.id}` })), e.art.cover(k.cover))), C.append(je("p", `${k.compilation ? `Made by ${e.who(kf(k))} from their own collection` : `Released by ${e.who(k.artist)}`}. ${k.added === 1 ? "1 player has" : `${k.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: ke, row: Pe } = _e(k, "above");
    return C.append(...ke), Pe.append(In("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), C.append(Pe), s && C.append(je("p", s, "ppp-cyan")), o && C.append(je("p", o, "ppp-warn")), [C];
  }
  function _e(k, C) {
    var ke, Pe, pe, Le, ot, yt, $, G, ie, J;
    const q = { lines: [], append(...ee) {
      this.lines.push(...ee);
    } }, te = BigInt(/^\d{1,12}$/.test(k.price ?? "") ? k.price : "0"), fe = e.player(), Ae = H().find((ee) => ee.id === k.id), ue = je("div", "", "ppp-award__row");
    if (Ae)
      q.append(je("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), ue.append(In("Play it", () => e.open(k), "primary"));
    else if (!fe.address)
      q.append(je("p", `Make your player first (${C}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), C !== "above" && ue.append(In("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!fe.unlocked)
      q.append(je("p", "Unlock your player to add this album to it.", "ppp-mute")), C !== "above" && ue.append(In("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (te > 0n) {
      const ee = U(fe.address)[k.id], Ee = e.main(), ce = `${Vr((ee == null ? void 0 : ee.amount) ?? te)} STX`;
      if (ee != null && ee.txid || (ee == null ? void 0 : ee.status) === "confirming") {
        q.append(je("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const be = In("Check now", () => void b(fe.address, ee, !0));
        be.disabled = Q.has(ee.order), ue.append(be);
      } else {
        const be = Se(k);
        if (((Pe = (ke = k.edition) == null ? void 0 : ke.content) == null ? void 0 : Pe.payout) === "per-song") {
          const ht = BigInt((ee == null ? void 0 : ee.amount) ?? te);
          q.append(je("p", `This album costs ${ce}, paid in one go${be > 0n ? `: ${Vr(be)} STX goes into a new album wallet in your player, as about ${(((Le = (pe = k.edition) == null ? void 0 : pe.terms) == null ? void 0 : Le.playsApprox) ?? 0).toLocaleString()} plays of this album, and the rest` : ", and it"} is split equally by song between the wallets that hold its songs (${Vr(ht - be)} STX). Xtrata takes nothing and never holds the money.`, "ppp-mute"));
        } else if (be > 0n) {
          const ht = BigInt((ee == null ? void 0 : ee.amount) ?? te);
          q.append(je("p", `This album costs ${ce}, paid in one go: ${Vr(ht - be)} STX goes straight to ${e.who(k.artist)}, and ${Vr(be)} STX goes into a new album wallet in your player, as about ${(((yt = (ot = k.edition) == null ? void 0 : ot.terms) == null ? void 0 : yt.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else q.append(je("p", `This album costs ${ce}. You pay ${e.who(k.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const Ie = ne(BigInt((ee == null ? void 0 : ee.amount) ?? te), ee ?? (be > 0n || ((G = ($ = k.edition) == null ? void 0 : $.content) == null ? void 0 : G.payout) === "per-song"));
        if (Ie && !Ie.ok && q.append(je("p", `Your player has ${Vr(Ie.has)} STX: not enough for ${ce} and the network fee (${Vr(Ie.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !ee) q.append(je("p", "Buying is paused right now.", "ppp-warn"));
        else if (ee) {
          if (Ie != null && Ie.ok) {
            const et = In(`Pay ${ce} from my player`, () => void Y(fe.address, ee, k.title), "primary");
            et.disabled = !!s, ue.append(et);
          }
          if (Ee) {
            const et = In(`Pay ${ce} from my wallet`, () => void E(Ee, fe.address, ee), Ie != null && Ie.ok ? "" : "primary");
            et.disabled = !!s, ue.append(et);
          } else if (ee.split || ee.shares) {
            const et = ee.shares ? "every song holder" : "the artist";
            q.append(je("p", Ie != null && Ie.ok ? `Or connect a Stacks wallet (Xverse or Leather): one approval pays ${et}${ee.split || (ie = ee.shares) != null && ie.plays ? " and your album wallet" : ""} together.` : `Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays ${et}${ee.split || (J = ee.shares) != null && J.plays ? " and your album wallet" : ""} together.`, "ppp-mute")), ue.append(In("Connect Stacks wallet", Xu, Ie != null && Ie.ok ? "" : "primary"));
          } else
            q.append(je("p", Ie != null && Ie.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), ue.append(In("Connect Stacks wallet", Xu, Ie != null && Ie.ok ? "" : "primary"));
          if (!ee.split && !ee.shares) {
            const et = je("div", "", "ppp-rel-pay"), mt = (Bt, Ct, dt) => {
              const Kt = je("p");
              return Kt.append(je("span", Bt), je("code", Ct), Kr(`order-${dt}:${ee.order}`, "Copy", () => Ct, "tiny", e.changed)), Kt;
            };
            et.append(mt("Send", Vr(ee.amount) + " STX", "amount"), mt("To", ee.to, "to"), mt("Memo", ee.memo, "memo")), q.append(et, je("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const ht = In("I have paid: check", () => void b(fe.address, ee, !0));
          ht.disabled = Q.has(ee.order), ue.append(ht);
        } else {
          if (Ie != null && Ie.ok) {
            const et = In(`Buy · ${ce} from my player`, () => void R(k), "primary");
            et.disabled = v || !!s, ue.append(et);
          }
          const ht = In(Ie != null && Ie.ok ? "Pay from a Stacks wallet" : `Buy · ${ce}`, () => void re(k), Ie != null && Ie.ok ? "" : "primary");
          ht.disabled = v || !!s, ue.append(ht);
        }
      }
    } else {
      q.append(je("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const ee = In("Add to my player", () => {
        L("add", k.id).then((Ee) => {
          var ce;
          Ee && ((ce = a == null ? void 0 : a.view) == null ? void 0 : ce.id) === k.id && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      ee.disabled = v, ue.append(ee);
    }
    return { lines: q.lines, row: ue };
  }
  function Be(k) {
    if (!t) return [je("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: C, row: q } = _e(k, "under You");
    return [...C, ...q.childElementCount ? [q] : [], ...s ? [je("p", s, "ppp-cyan")] : [], ...o ? [je("p", o, "ppp-warn")] : []];
  }
  const Je = () => {
    var k;
    return `${s}|${o}|${v}|${(k = e.playerPay) != null && k.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(U(e.player().address))}|${H().map((C) => C.id + ":" + (C.copy ?? "")).join(",")}`;
  }, qt = (k) => {
    const C = H().find((q) => q.id === k);
    return C ? C.copy ?? null : void 0;
  };
  let Qe = !1;
  function ve() {
    const k = t ? H() : [];
    if (!k.length) return null;
    const C = je("details", "", "ppp-release-manage");
    C.open = Qe, C.ontoggle = () => {
      Qe = C.open;
    };
    const q = k.filter((fe) => fe.hidden).length;
    C.append(je("summary", `Albums I added (${k.length}${q ? `, ${q} hidden` : ""})`));
    const te = e.player().unlocked;
    te || C.append(je("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const fe of k) {
      const Ae = je("div", "", "ppp-release-row" + (fe.hidden ? " is-hidden" : "")), ue = je("span", "", "ppp-release-row__t");
      ue.append(je("b", fe.title), je("span", `${fe.subtitle || e.who(kf(fe))}${fe.hidden ? " · hidden" : ""}`));
      const ke = In(fe.hidden ? "Show" : "Hide", () => void L(fe.hidden ? "show" : "hide", fe.id), "tiny"), Pe = In("Remove", () => void L("remove", fe.id), "tiny");
      ke.disabled = Pe.disabled = !te || v, Ae.append(ue, ke, Pe), C.append(Ae);
    }
    return C.append(je("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && C.append(je("p", o, "ppp-warn")), C;
  }
  let Ne = null, he = [], de = null;
  const A = je("input");
  A.maxLength = 60, A.placeholder = "Title of the single, EP or album", A.setAttribute("aria-label", "Release title");
  const P = je("input");
  P.maxLength = 80, P.placeholder = "Artist name shown under the title", P.setAttribute("aria-label", "Artist name");
  const V = je("input");
  V.inputMode = "numeric", V.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", V.setAttribute("aria-label", "Cover inscription number");
  const ge = je("input");
  ge.inputMode = "decimal", ge.placeholder = "Price in STX, e.g. 2 (0 makes it free)", ge.setAttribute("aria-label", "Price in STX");
  let we = null;
  const Xe = (k, C, q = "") => {
    we = (we == null ? void 0 : we.id) === k && we.what === C ? null : { id: k, what: C }, (we == null ? void 0 : we.what) === "price" && (ge.value = q), o = "", e.changed();
  };
  async function at(k, C) {
    if (s) return;
    const q = WC(ge.value);
    if (q === null || !GC(q)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const te = { artist: k, release: C.id, price: q.toString(), issued: e.now() }, fe = await e.sign(k, qC(te));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Wl({ request: te, signature: fe })), o = q > 0n ? `Price set ✓ “${C.title}” now costs ${Vr(q)} STX, paid straight to this wallet.` : `“${C.title}” is free again ✓`, we = null, Ke(k, !0);
    } catch (te) {
      o = te.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const qe = (k) => `${location.origin}${location.pathname}?release=${k}`;
  function $e(k) {
    Ne = { for: k, loading: !0 }, he = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(k)).then(
      (C) => {
        const q = Array.isArray(C == null ? void 0 : C.songs) ? C.songs.filter((te) => Number.isSafeInteger(te == null ? void 0 : te.id) && typeof te.title == "string") : null;
        Ne = q ? { for: k, songs: q, more: !!C.more } : { for: k, error: "Your songs could not be read right now." };
      },
      (C) => {
        Ne = { for: k, error: C.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function Ke(k, C = !1) {
    !C && (de == null ? void 0 : de.for) === k && e.now() - de.at < 6e4 || (de = { for: k, list: (de == null ? void 0 : de.for) === k ? de.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(k)).then((q) => {
      Array.isArray(q == null ? void 0 : q.releases) && (de = { for: k, list: q.releases.filter(Af), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function Fe(k) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const C = V.value.trim().replace(/^#/, ""), q = p2({ title: A.value.trim(), subtitle: P.value.trim(), tracks: [...he], cover: C ? Number(C) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const te = { artist: k, hash: g2(q), issued: e.now() }, fe = await e.sign(k, VC(te));
        s = "Releasing…", e.changed();
        const Ae = await e.json("/radio/release/create", Wl({ definition: q, request: te, signature: fe }));
        o = `${Ae.existing ? "Already released" : "Released"} ✓ “${Ae.title}”. Its link is below.`, he = [], A.value = "", V.value = "", e.audition.stop(), Ke(k, !0);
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
    const C = he.map(($) => k.find((G) => G.id === $)).filter(($) => !!$), q = V.value.trim().replace(/^#/, ""), te = /^\d{1,9}$/.test(q) ? Number(q) : null, fe = e.art.cover(te), Ae = C[0] ? e.art.song(C[0].id, !0) : null, ue = je("div", "", "ppp-release-preview");
    ue.append(je("p", "How it will look", "ppp-featured__h"));
    const ke = je("p", "", "ppp-release-in__h"), Pe = je("b", A.value.trim() || "Untitled"), pe = je("span", `${P.value.trim() || e.who(e.main())} · ${C.length} ${C.length === 1 ? "song" : "songs"}`);
    ke.append(Pe, pe);
    const Le = je("div", "", "ppp-rel-top");
    Le.append(Jl(te ? fe : Ae || "", "💿", "", "is-cover"), ke), ue.append(Le, M(C.map(($) => ({ id: $.id, title: $.title })), fe));
    const ot = C.filter(($) => e.art.song($.id, !0) === null).length, yt = [];
    te && !fe && yt.push(`Looking for an image in #${te}… If none appears, that inscription is not a picture.`), ot && yt.push(`Finding artwork for ${ot} ${ot === 1 ? "song" : "songs"}…`), !ot && C.some(($) => e.art.song($.id, !1) === "") && yt.push(`A numbered square is a song with no artwork of its own${fe ? ": it shows the cover, dimmed" : ""}.`);
    for (const $ of yt) ue.append(je("p", $, "ppp-mute"));
    return A.oninput = () => {
      Pe.textContent = A.value.trim() || "Untitled";
    }, P.oninput = () => {
      pe.textContent = `${P.value.trim() || e.who(e.main())} · ${C.length} ${C.length === 1 ? "song" : "songs"}`;
    }, V.onchange = () => e.changed(), ue;
  }
  function gt() {
    var q;
    const k = e.main();
    if (!t || !k)
      return Ne && (Ne = null, he = [], It()), null;
    const C = [je("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (Ne && Ne.for !== k && (Ne = null, he = [], Mt.clear(), It()), !Ne) C.push(In("Show the songs in my wallet", () => $e(k), "primary"));
    else if (Ne.loading) C.push(je("p", "Reading your wallet…", "ppp-cyan"));
    else if (Ne.error) C.push(je("p", Ne.error, "ppp-warn"), In("Try again", () => $e(k)));
    else if (!Ne.songs.length) C.push(je("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      C.push(je("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const te = je("div", "", "ppp-release-songs");
      for (const ue of Ne.songs) {
        const ke = he.indexOf(ue.id), Pe = je("div", "", "ppp-release-song" + (ke >= 0 ? " is-on" : "")), pe = e.audition.state(ue.id);
        pe !== "idle" && Mt.add(ue.id);
        const Le = In(pe === "playing" ? "❚❚" : pe === "loading" ? "…" : "▶", () => e.audition.toggle(ue.id), "ppp-release-hear" + (pe === "playing" ? " is-on" : ""));
        Le.setAttribute("aria-label", pe === "playing" ? `Stop ${ue.title}` : `Listen to ${ue.title}`), Le.title = pe === "error" ? "This song could not be played just now" : pe === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const ot = e.art.song(ue.id, ke >= 0 || Mt.has(ue.id)), yt = In("", () => {
          he = ke >= 0 ? he.filter(($) => $ !== ue.id) : [...he, ue.id], e.changed();
        }, "ppp-release-pick");
        yt.setAttribute("aria-pressed", String(ke >= 0)), yt.append(je("i", ke >= 0 ? String(ke + 1) : "+"), je("b", ue.title), je("span", pe === "error" ? "could not play" : `${ue.artist ? ue.artist + " · " : ""}#${ue.id}`, pe === "error" ? "ppp-warn" : "")), Pe.append(Le, Jl(ot || "", ot === "" ? "♪" : "", ""), yt), te.append(Pe);
      }
      C.push(te), Ne.more && C.push(je("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !P.value && he.length && (P.value = ((q = Ne.songs.find((ue) => ue.id === he[0])) == null ? void 0 : q.artist) || "");
      const fe = he.length === 0 ? "release" : he.length === 1 ? "single" : he.length <= 6 ? "EP" : "album", Ae = In(he.length ? `Sign and release this ${fe} · ${he.length} ${he.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Fe(k), "primary");
      Ae.disabled = !he.length || !!s, C.push(A, P, V), he.length && C.push(xt(Ne.songs)), C.push(Ae);
    }
    if (s && C.push(je("p", s, "ppp-cyan")), o && !a && C.push(je("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), Ke(k), (de == null ? void 0 : de.for) === k && de.list.length) {
      C.push(je("p", "Your releases", "ppp-featured__h"));
      for (const te of de.list) {
        const fe = je("div", "", "ppp-release-row"), Ae = je("span", "", "ppp-release-row__t"), ue = BigInt(/^\d{1,12}$/.test(te.price ?? "") ? te.price : "0"), ke = ue > 0n ? ` · ${Vr(ue)} STX · ${(te.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Ae.append(je("b", te.title), je("span", `${tw(te)} · added by ${te.added.toLocaleString()} ${te.added === 1 ? "player" : "players"}${ke}`)), fe.append(Ae, Kr("release-link:" + te.id, "Copy link", () => qe(te.id), "tiny", e.changed)), n.sales) {
          const pe = In("Price", () => Xe(te.id, "price", ue > 0n ? Vr(ue) : ""), "tiny");
          pe.setAttribute("aria-expanded", String((we == null ? void 0 : we.id) === te.id && we.what === "price")), fe.append(pe);
        }
        if (n.copies && e.copies) {
          const pe = In("Send copies", () => Xe(te.id, "copies"), "tiny");
          pe.setAttribute("aria-expanded", String((we == null ? void 0 : we.id) === te.id && we.what === "copies")), fe.append(pe);
        }
        if (C.push(fe), (we == null ? void 0 : we.id) !== te.id) continue;
        const Pe = je("div", "", "ppp-release-way");
        if (we.what === "price" && n.sales) {
          const pe = In("Sign this price", () => void at(k, te), "primary");
          pe.disabled = !!s, Pe.append(
            je("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            ge,
            pe
          );
        } else we.what === "copies" && n.copies && e.copies && Pe.append(...e.copies(k, { id: te.id, title: te.title }));
        Pe.childNodes.length && C.push(Pe);
      }
    }
    return C;
  }
  const ft = () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(Ne != null && Ne.songs) && !!e.main()), rn = () => t ? H() : [];
  return { sync: rt, albums: N, banner: le, manage: ve, fold: gt, wantsArt: ft, enabled: () => t === !0, all: rn, isArchived: (k) => w().has(k) || rn().some((C) => C.id === k && C.hidden), putAway: (k, C) => L(C ? "hide" : "show", k), removeAlbum: (k) => L("remove", k), gave: (k, C) => {
    const q = e.player().address;
    q && (I(q, k, !0), Array.isArray(C) && g(q, C, !0), e.changed());
  }, buyBox: Be, buyState: Je, owned: qt, note: () => o, busy: () => v };
}
const Ef = "xtrata.radio.replace.v1", ur = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, as = (e, t, n = "") => {
  const r = ur("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, nw = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function HB(e) {
  let n = (() => {
    try {
      const v = JSON.parse(e.store.get(Ef) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, e.store.set(Ef, v ? JSON.stringify(v) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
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
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function l(v) {
    v.listening && (i = "", r({ old: v.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function w(v) {
    var O;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, e.store.set(Ef, JSON.stringify(n)));
    const x = [], I = (U, se) => x.push(ur("p", `Replacing your old player · step ${U} of 3 · ${se}`, "ppp-cyan")), j = () => as("Stop · keep my old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      x.push(ur("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? x.push(ur("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), as("Back up my player · 24 words", e.backup, "primary")) : v.backedUp && x.push(ur("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const U = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return x.push(ur("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${U}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), x.push(as("Done", g, "quiet")), x;
    }
    if (!v.listening || n.removed)
      return n.removed ? (I(3, "claim your new player"), x.push(ur("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), x.push(as("Hide this", g, "quiet")), x) : null;
    if (u(n.old), v.step === "locked" || v.step === "intro")
      return I(1, "empty it"), x.push(ur("p", "Unlock your old player so it can be emptied."), as("Unlock my old player", e.unlock, "primary"), j()), x;
    const H = e.keepBoth(v), L = (U) => (I(1, "empty it"), x.push(ur("p", U, "ppp-warn")), H && x.push(as("Keep both players instead", () => {
      g(), H();
    }, "primary")), x.push(j()), x);
    if (v.slot !== 0) return L("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return I(1, "empty it"), x.push(ur("p", "Checking what this player has…", "ppp-mute"), j()), x;
    if (s.n === null) return L("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return L(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((O = v.award) == null ? void 0 : O.state) === "claimed" && v.award.holds !== !1) return L("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((U) => ["prepared", "signed", "unknown", "pending"].includes(String(U.status))))
      return I(1, "empty it"), x.push(ur("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), j()), x;
    if (v.balance === void 0)
      return I(1, "empty it"), x.push(ur("p", "Checking what it holds…", "ppp-mute"), j()), x;
    if (v.balance > e.dust(v))
      return I(1, "empty it"), x.push(ur("p", `It holds ${nw(v.balance)} STX. Send it back${v.returnTo ? ` to ${e.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? x.push(as("Send everything back", e.returnAll, "primary")) : x.push(ur("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), as("Connect Stacks wallet", Xu, "primary")), x.push(j()), x;
    I(2, "remove it from this device"), x.push(ur("p", v.balance > 0n ? `Empty ✓ (the ${nw(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), x.push(ur("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const D = as(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (U) => {
        i = /cancel/i.test((U == null ? void 0 : U.message) || "") ? "" : (U == null ? void 0 : U.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return D.disabled = a || !!v.busy, x.push(D, j()), i && x.push(ur("p", i, "ppp-warn")), x;
  }
  return { active: d, claiming: f, start: l, stop: g, lines: w };
}
const un = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, _a = (e, t, n = "") => {
  const r = un("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, OB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function UB(e) {
  const t = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", a = null;
  const u = (g) => {
    const w = (e.store.get(t(g)) || "").trim();
    return jn(w) && w !== g ? w : "";
  };
  async function d(g) {
    if (!r) {
      r = !0, e.changed();
      try {
        const w = encodeURIComponent(g), [v, x] = await Promise.all([e.json("/radio/release/songs?wallet=" + w), e.json("/radio/release/images?wallet=" + w)]);
        if (!Array.isArray(v == null ? void 0 : v.songs) || !Array.isArray(x == null ? void 0 : x.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: v.songs.filter((I) => Number.isSafeInteger(I == null ? void 0 : I.id)).map((I) => ({ id: I.id, title: String(I.title ?? "") })),
          images: x.images.filter((I) => Number.isSafeInteger(I)),
          more: !!v.more || !!x.more
        } };
      } catch {
        n = { for: g, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, e.changed();
      }
    }
  }
  async function f(g, w) {
    if (!s) {
      s = g.id, o = "", e.changed();
      try {
        const v = await e.signGive(g.id, w, { title: g.title, copy: g.copy }), x = await e.json("/radio/release/give", OB(v));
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
    const w = e.player();
    if (!w.address) return null;
    const v = w.address, x = [];
    if (x.push(un("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !w.unlocked)
      return x.push(un("p", "Unlock your player first.", "ppp-warn")), x;
    const I = u(v);
    if (a || (a = un("input"), a.type = "text", a.placeholder = "SP… address of your other player", a.autocomplete = "off", a.spellcheck = !1, a.setAttribute("aria-label", "Address of the player to move to"), a.oninput = () => {
      i = a.value;
    }), !I) {
      a.value = i;
      const Q = _a("Move to this player", () => {
        const b = i.trim();
        if (!jn(b)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (b === v) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(v), b), i = "", o = "", e.changed();
      }, "tiny"), W = un("div", "", "ppp-pick");
      return W.append(a, " ", Q), x.push(W), o && x.push(un("p", o, "ppp-warn")), x;
    }
    const j = un("p", "Moving to ", "");
    if (j.append(un("code", I, "ppp-addr-full"), " ", _a("Change", () => {
      e.store.set(t(v), null), e.changed();
    }, "tiny")), x.push(j), !g) return x;
    const H = e.busy() || !!s, L = e.copies();
    x.push(un("p", "1 · Your copies of editions", "ppp-cyan")), L.length || x.push(un("p", "This player has no copies of editions.", "ppp-mute"));
    for (const Q of L) {
      const W = un("p", `${Q.title} · No. ${Q.copy} `, "");
      if (Q.plays) W.append(un("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const b = _a(s === Q.id ? "Confirm in the box below…" : "Give to that player", () => void f(Q, I), "tiny");
        b.disabled = H, W.append(b);
      }
      x.push(W);
    }
    x.push(un("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || d(v));
    const D = e.sent(), O = e.record(), U = (Q, W) => {
      const b = un("p", `#${Q} · ${W} `, ""), E = D[String(Q)];
      if (E) {
        b.append(un("span", E.to === I ? "on its way ✓ " : `sent to ${E.to} `, "ppp-ok"));
        const Y = un("a", "tx");
        Y.href = e.explorer(E.txid), Y.target = "_blank", Y.rel = "noopener", b.append(Y);
      } else {
        const Y = _a("Send", () => void e.sendInscription(Q, I), "tiny");
        Y.disabled = H, b.append(Y);
      }
      return b;
    };
    if (!n || n.for !== v || r) x.push(un("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) x.push(un("p", n.error, "ppp-warn"), _a("Try again", () => void d(v), "tiny"));
    else {
      const Q = n.view;
      Q.songs.length && x.push(un("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const W of Q.songs) x.push(U(W.id, `${W.title || "Song"} (song)`));
      for (const W of Q.images) W !== O && x.push(U(W, "image"));
      Q.more && x.push(un("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    O !== null && x.push(U(O, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && O === null && x.push(un("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), x.push(un("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), x.push(un("p", "3 · Last, the STX", "ppp-cyan"));
    const se = e.linked();
    if (se) x.push(un("p", `This player is linked to ${se}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === I) x.push(un("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      x.push(un("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const Q = _a("Send returns to that player", () => e.setReturnTo(I), "tiny");
      Q.disabled = H, x.push(Q);
    }
    return x.push(un("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && x.push(un("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), x;
  }
  return { body: l };
}
const DB = "xtrata.xyz/radio/listener", FB = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, Zl = 10, rw = 7 * 24 * 60 * 60 * 1e3, j2 = (e) => ({
  domain: fr({ name: Gt(DB), version: Gt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: Gt(FB[e.action]),
    action: Gt(e.action),
    listener: Gt(e.listener),
    wallet: Gt(e.wallet),
    issued: Fn(e.issued)
  })
}), jB = (e) => u0(d0(UL(j2(e))));
function RB(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? II(LI(jB(e), Jp(n)), qo.Mainnet) : null;
  } catch {
    return null;
  }
}
function ow(e) {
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
}, lr = (e, t, n = "tiny") => {
  const r = Ve("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, $f = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), Ql = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), eu = (e) => /cancel|reject|denied|closed|not now/i.test(e), zB = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;
function VB(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let a = !1, u = null, d = !1, f = null, l = "", g = "", w = "", v = !1, x = "", I = "", j = null, H = "", L = "", D = !1, O = "", U = null, se = null, Q = !1, W = !1;
  const b = (he, de = !1) => {
    L = he, D = de, e.changed();
  }, E = (he) => {
    x = he, e.changed();
  };
  async function Y(he, de = !1) {
    if (!(s || !de && n === he && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let A;
        if (e.player().canSign) {
          const V = await e.readOwn();
          A = (await e.json("/radio/listener", $f({ request: V.request, listenerSignature: V.signature }))).view;
        } else A = (await e.json("/radio/listener?listener=" + encodeURIComponent(he))).view;
        const P = ow(A);
        if (!P || P.listener !== he) throw new Error("unreadable");
        t = P, n = he, r = "";
      } catch {
        n = he, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const R = (he) => [he, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((de) => de.wallet)) ?? []];
  async function ne(he) {
    if (!a) {
      a = !0, e.changed();
      try {
        await Promise.all(R(he).map(async (de) => {
          const A = i.get(de);
          if (!(A != null && A.songs && Date.now() - A.at < 12e4))
            try {
              const P = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(de));
              if (!Array.isArray(P == null ? void 0 : P.songs)) throw new Error("unreadable");
              i.set(de, { at: Date.now(), more: !!P.more, songs: P.songs.filter((V) => Number.isSafeInteger(V == null ? void 0 : V.id)).map((V) => ({ id: V.id, title: String(V.title ?? ""), artist: String(V.artist ?? "") })) });
            } catch {
              i.set(de, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        a = !1, e.changed();
      }
    }
  }
  async function re(he) {
    const de = await e.json("/radio/listener", $f(he)), A = ow(de == null ? void 0 : de.view);
    A && A.listener === n ? t = A : n && await Y(n, !0);
  }
  async function Se(he) {
    const de = await e.signWallet(he.wallet, j2(he)), A = RB(he, de);
    if (A === he.wallet) return de;
    if (!A) throw new Error("The wallet did not sign. Nothing changed.");
    return I = A, null;
  }
  const Ce = (he = !1) => {
    u = he ? "choose" : "about", d = he, l = "", g = "", w = "", x = "", I = "", j = null, U && (U.value = ""), L = "", e.changed();
  }, rt = () => {
    u = null, x = "", I = "", f = null, e.changed();
  };
  async function N(he) {
    const de = w.trim();
    x = "";
    let A = de, P = "";
    if (zB.test(de)) {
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
    if (R(he).includes(A)) {
      E(`${e.who(A)} is under this player already.`);
      return;
    }
    l = A, g = P || e.nameOf(A) || "", u = "sign", x = "", I = "", e.changed();
  }
  async function M(he) {
    if (!H) {
      H = "join", x = "", I = "", e.changed();
      try {
        const de = { action: "join", listener: he, wallet: l, issued: e.now() }, A = await Se(de);
        if (!A) return;
        u = "confirm", e.changed();
        const P = await e.signListener("join", l, g || e.nameOf(l), de.issued);
        if (P.request.issued !== de.issued || P.request.wallet !== l || P.request.listener !== he) throw new Error("The box signed something different. Nothing changed: try again.");
        await re({ request: P.request, walletSignature: A, listenerSignature: P.signature }), j = l, u = "done", i.delete(l), ne(he);
      } catch (de) {
        const A = (de == null ? void 0 : de.message) || "";
        u = "sign", x = eu(A) ? "Stopped. Nothing changed. Sign again when you are ready." : A || "Nothing changed. Try again.";
      } finally {
        H = "", e.changed();
      }
    }
  }
  function le(he, de) {
    const A = Ve("div", "", "ppp-walk"), P = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[u];
    A.append(Ve("p", u === "done" ? "Added ✓" : `Add a wallet · step ${P} of 4`, "ppp-walk-step"));
    const V = e.busy() || !!H, ge = () => lr(u === "done" ? "Finished" : "Cancel", rt, "tiny");
    if (u === "about") {
      A.append(
        Ve("p", "What joining means", "ppp-walk-title"),
        Ve("p", "⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.", "ppp-warn"),
        Ve("p", "This player can sign compilations of the songs a joined wallet holds."),
        Ve("p", "Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new."),
        Ve("p", "Only add a wallet of yours, or of someone you make music with.", "ppp-mute")
      );
      const Fe = Ve("div", "", "ppp-walk-actions");
      return Fe.append(lr("I understand, continue", () => {
        u = "choose", e.changed();
      }, "primary"), " ", ge()), A.append(Fe), A;
    }
    if (u === "choose") {
      A.append(Ve("p", d ? "Which wallet next?" : "Which wallet?", "ppp-walk-title"));
      const Fe = Ve("ol", "", "ppp-walk-list");
      Fe.append(
        Ve("li", "Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else."),
        Ve("li", "Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.")
      ), A.append(Fe), e.hasStacksWallet() || A.append(Ve("p", "This browser has no Xverse or Leather. Open the radio in the browser where you use them.", "ppp-warn")), U || (U = Ve("input"), U.type = "text", U.placeholder = "name.btc or SP… address", U.autocomplete = "off", U.spellcheck = !1, U.setAttribute("aria-label", "The .btc name or address of the wallet to add"), U.oninput = () => {
        w = U.value;
      }, U.onkeydown = (gt) => {
        gt.key === "Enter" && N(he);
      }), document.activeElement !== U && (U.value = w);
      const It = lr(v ? "Looking up…" : "Next", () => void N(he), "primary");
      It.disabled = v;
      const Mt = Ve("div", "", "ppp-pick");
      Mt.append(U, " ", It), A.append(Mt), x && A.append(Ve("p", x, "ppp-warn"));
      const xt = Ve("div", "", "ppp-walk-actions");
      return xt.append(ge()), A.append(xt), A;
    }
    const we = `${g ? g + " · " : ""}${l}`;
    if (u === "sign") {
      if (A.append(Ve("p", "Sign in Xverse or Leather", "ppp-walk-title"), Ve("p", "Adding:"), Ve("code", we, "ppp-addr-full")), I) {
        A.append(Ve("p", `Xverse or Leather signed as ${e.who(I)} (${I}), not the wallet above: it was still on that account. Nothing changed.`, "ppp-warn"));
        const xt = Ve("div", "", "ppp-walk-actions"), gt = lr(`Add ${e.who(I)} instead`, () => {
          if (I === he || R(he).includes(I)) {
            E(`${e.who(I)} is ${I === he ? "this player itself" : "under this player already"}. Switch the extension to the wallet above, then sign again.`);
            return;
          }
          l = I, g = e.nameOf(I) || "", I = "", x = "", e.changed();
        }, "tiny");
        return xt.append(lr("I switched: sign again", () => void M(he), "primary"), " ", gt, " ", ge()), A.append(xt), x && A.append(Ve("p", x, "ppp-warn")), A;
      }
      A.append(Ve("p", "Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.", "ppp-mute"));
      const Fe = Ve("div", "", "ppp-walk-actions"), It = lr(H ? "Waiting for Xverse or Leather…" : "Sign", () => void M(he), "primary");
      It.disabled = V;
      const Mt = lr("Change wallet", () => {
        u = "choose", x = "", e.changed();
      }, "tiny");
      return Mt.disabled = !!H, Fe.append(It, " ", Mt, " ", ge()), A.append(Fe), H && A.append(Ve("p", "Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.", "ppp-mute")), x && A.append(Ve("p", x, "ppp-warn")), A;
    }
    if (u === "confirm") {
      A.append(
        Ve("p", "Now confirm in your player", "ppp-walk-title"),
        Ve("p", "Xverse or Leather signed ✓", "ppp-ok"),
        Ve("p", "Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.")
      );
      const Fe = Ve("div", "", "ppp-walk-actions");
      return Fe.append(lr("Show me the box", () => e.showBox(), "primary")), A.append(Fe), A;
    }
    const Xe = j, at = de.members.find((Fe) => Fe.wallet === Xe), qe = i.get(Xe);
    A.append(Ve("p", `${e.who(Xe)} is under your player`, "ppp-walk-title")), A.append(Ve("p", qe ? qe.songs ? `${qe.songs.length}${qe.more ? "+" : ""} song${qe.songs.length === 1 ? "" : "s"} now count as this player’s.` : "Its songs could not be read right now: they show below once they can." : "Checking its songs…", qe != null && qe.songs ? "ppp-ok" : "ppp-mute")), at && A.append(Ve("p", `It can be your main name from ${Ql(Math.max(at.joinedAt + rw, de.nextPrimaryAt ?? 0))}.`, "ppp-mute"));
    const $e = Ve("div", "", "ppp-walk-actions"), Ke = f;
    return Ke && $e.append(lr(Ke.label, () => {
      rt(), Ke.go();
    }, "primary"), " "), de.members.length < Zl && $e.append(lr("Add another wallet", () => {
      const Fe = f;
      Ce(!0), f = Fe;
    }, Ke ? void 0 : "primary"), " "), $e.append(ge()), A.append($e), de.members.length < Zl && A.append(Ve("p", "For another wallet, switch Xverse or Leather to it first.", "ppp-mute")), A;
  }
  async function _e(he, de) {
    if (!H) {
      H = "primary" + de, I = "", b(`Step 1 of 2: sign in Xverse or Leather as ${e.who(de)}. Switch to that wallet in the extension first.`, !0);
      try {
        const A = { action: "primary", listener: he, wallet: de, issued: e.now() }, P = await Se(A);
        if (!P) {
          b(`Xverse or Leather signed as ${e.who(I)}, not ${e.who(de)}. Switch to ${e.who(de)} in the extension, then tap Make main name again.`);
          return;
        }
        b("Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).", !0);
        const V = await e.signListener("primary", de, e.nameOf(de), A.issued);
        await re({ request: V.request, walletSignature: P, listenerSignature: V.signature }), b(`Main name set ✓ Your player now shows as ${e.who(de)}.`, !0);
      } catch (A) {
        const P = (A == null ? void 0 : A.message) || "";
        b(eu(P) ? "Stopped. Nothing changed." : P || "Nothing changed. Try again.");
      } finally {
        H = "", e.changed();
      }
    }
  }
  async function Be(he, de, A) {
    if (!H) {
      H = he + de, b("Tap to confirm in your player’s box (lit up above).", !0);
      try {
        const P = await e.signListener(he, de, e.nameOf(de));
        await re({ request: P.request, listenerSignature: P.signature }), he === "leave" && i.delete(de), b(A, !0);
      } catch (P) {
        const V = (P == null ? void 0 : P.message) || "";
        b(eu(V) ? "Stopped. Nothing changed." : V || "Nothing changed. Try again.");
      } finally {
        H = "", e.changed();
      }
    }
  }
  async function Je(he) {
    var de;
    if (!H) {
      H = "out" + he, I = "", b(`Sign in Xverse or Leather as ${e.who(he)}. Switch to that wallet in the extension first.`, !0);
      try {
        const A = { action: "leave", listener: "", wallet: he, issued: e.now() }, P = await Se(A);
        if (!P) {
          b(`Xverse or Leather signed as ${e.who(I)}, not ${e.who(he)}. Switch to it in the extension, then try again.`);
          return;
        }
        const V = await e.json("/radio/listener", $f({ request: A, walletSignature: P }));
        O = "", se && (se.value = ""), (de = V == null ? void 0 : V.view) != null && de.listener && V.view.listener === n && await Y(n, !0), b(`Taken out ✓ ${e.who(he)} is no longer under that player.`, !0);
      } catch (A) {
        const P = (A == null ? void 0 : A.message) || "";
        b(eu(P) ? "Stopped. Nothing changed." : P || "Nothing changed. Try again.");
      } finally {
        H = "", e.changed();
      }
    }
  }
  function qt() {
    const he = e.player().root;
    if (!t || t.listener !== he) return "";
    const de = t.members.length, A = t.primary ? e.who(t.primary.wallet) : "";
    return A ? `${A}${de ? ` + ${de} wallet${de === 1 ? "" : "s"}` : ""}` : de ? `${de} wallet${de === 1 ? "" : "s"}` : "";
  }
  function Qe(he) {
    var rn;
    const de = e.player();
    if (!de.root) return null;
    const A = de.root;
    if (de.canSign && (n !== A || !s && r && Date.now() - o > 3e4 || Date.now() - o > 6e4) && Y(A), !he) return [];
    const P = [];
    if (!de.unlocked)
      return P.push(Ve("p", "Unlock your player first.", "ppp-warn")), P;
    if (!de.canSign)
      return P.push(Ve("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), P;
    if (s && !t)
      return P.push(Ve("p", "Checking the wallets under this player…", "ppp-mute")), P;
    if (r || !t || t.listener !== A)
      return P.push(Ve("p", r || "Checking…", "ppp-warn"), lr("Try again", () => void Y(A, !0))), P;
    const V = t, ge = e.busy() || !!H, we = e.now();
    if (u)
      return P.push(le(A, V)), P;
    P.push(Ve("p", "Your other Stacks wallets, under this player: their names and songs in one place, as one holder.", "ppp-mute"));
    const Xe = Ve("p", "Main name: ");
    V.primary ? Xe.append(Ve("strong", e.who(V.primary.wallet)), V.primary.source === "linked" ? " (your linked wallet)" : "") : Xe.append(Ve("span", "none yet (the player shows under its own address)", "ppp-mute")), P.push(Xe), V.previous && P.push(Ve("p", `Previously ${e.who(V.previous.wallet)}, shown beside it until ${Ql(V.previous.until)}.`, "ppp-mute")), V.nextPrimaryAt && P.push(Ve("p", `The main name can change again from ${Ql(V.nextPrimaryAt)} (once a week).`, "ppp-mute"));
    const at = Ve("div", "", "ppp-umbrella-list"), qe = (nt) => {
      var _;
      return ((_ = V.primary) == null ? void 0 : _.wallet) === nt;
    }, $e = (nt, _) => {
      if (qe(nt)) return Ve("span", "main name ✓", "ppp-ok");
      const oe = Math.max(_ !== null ? _ + rw : 0, V.nextPrimaryAt ?? 0);
      if (oe > we) return Ve("span", `main name from ${Ql(oe)}`, "ppp-mute");
      const Z = lr(H === "primary" + nt ? "Signing…" : "Make main name", () => void _e(A, nt));
      return Z.disabled = ge, Z;
    }, Ke = (nt, _, oe) => {
      const Z = Ve("div", "", "ppp-umbrella-row"), k = Ve("div", "", "ppp-umbrella-who");
      k.append(Ve("strong", e.who(nt)), Ve("span", " · " + _, "ppp-mute"), Ve("code", nt, "ppp-addr-full"));
      const C = Ve("div", "", "ppp-umbrella-act");
      return C.append(...oe), Z.append(k, C), Z;
    };
    V.linked && at.append(Ke(V.linked, "linked to this player", [$e(V.linked, null)]));
    for (const nt of V.members) {
      const _ = lr(nt.hidden ? "Show" : "Hide", () => void Be(nt.hidden ? "show" : "hide", nt.wallet, nt.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      _.disabled = ge || !nt.hidden && qe(nt.wallet), !nt.hidden && qe(nt.wallet) && (_.title = "The wallet with the main name is always shown.");
      const oe = lr(H === "leave" + nt.wallet ? "Confirm…" : "Take out", () => void Be("leave", nt.wallet, `Taken out ✓ ${e.who(nt.wallet)} is no longer under this player. Anything made before stays.`));
      oe.disabled = ge, at.append(Ke(nt.wallet, nt.hidden ? "hidden" : "joined", [$e(nt.wallet, nt.joinedAt), _, oe]));
    }
    if (P.push(at), P.push(Ve("p", `${V.members.length} of ${Zl} wallets joined. Album wallets are part of your player already and never count.`, "ppp-mute")), P.push(Ve("p", ((rn = V.primary) == null ? void 0 : rn.source) === "chosen" ? `Your plays, likes and awards are credited to ${e.who(V.primary.wallet)}, your main name. Returns still go only to ${V.linked ? e.who(V.linked) : "where the money came from"}.` : "Choose a main name and your plays, likes and awards are credited to it. Returns never move: they still go only to your linked wallet.", "ppp-mute")), V.members.length < Zl) {
      const nt = lr("＋ Add a wallet", () => Ce(), "primary ppp-umbrella-add");
      nt.disabled = ge, P.push(nt);
    }
    L && P.push(Ve("p", L, D ? "ppp-ok" : "ppp-warn"));
    const Fe = Ve("details", "", "ppp-umbrella-fold");
    Fe.open = Q, Fe.ontoggle = () => {
      Q !== Fe.open && (Q = Fe.open, e.changed());
    };
    const It = R(A);
    let Mt = 0, xt = 0, gt = 0;
    for (const nt of It) {
      const _ = i.get(nt);
      _ && (gt++, _.songs ? Mt += _.songs.length : xt++);
    }
    if (Fe.append(Ve("summary", gt === It.length ? `Songs across your wallets (${Mt}${xt ? "+" : ""})` : "Songs across your wallets")), Q) {
      It.some((_) => !i.has(_)) && !a && ne(A);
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
      const nt = lr("Look again", () => {
        i.clear(), ne(A);
      });
      nt.disabled = a, Fe.append(nt);
    }
    P.push(Fe);
    const ft = Ve("details", "", "ppp-umbrella-fold");
    if (ft.open = W, ft.ontoggle = () => {
      W !== ft.open && (W = ft.open, e.changed());
    }, ft.append(Ve("summary", "A wallet of yours under someone else’s player?")), W) {
      ft.append(Ve("p", "The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.", "ppp-mute")), se || (se = Ve("input"), se.type = "text", se.placeholder = "SP… address of your wallet", se.autocomplete = "off", se.spellcheck = !1, se.setAttribute("aria-label", "Address of your wallet to take out"), se.oninput = () => {
        O = se.value;
      }), document.activeElement !== se && (se.value = O);
      const nt = lr(H.startsWith("out") ? "Signing…" : "Take it out", () => {
        const oe = O.trim();
        if (!jn(oe)) {
          b("Enter a Stacks address starting SP.");
          return;
        }
        Je(oe);
      });
      nt.disabled = ge;
      const _ = Ve("div", "", "ppp-pick");
      _.append(se, " ", nt), ft.append(_);
    }
    return P.push(ft), P;
  }
  function ve() {
    const he = e.player().root;
    return !he || !t || t.listener !== he ? null : R(he).map((de) => ({ wallet: de, songs: i.has(de) ? i.get(de).songs : void 0 }));
  }
  function Ne() {
    const he = e.player().root;
    he && (i.clear(), (t == null ? void 0 : t.listener) === he ? ne(he) : Y(he).then(() => {
      (t == null ? void 0 : t.listener) === he && ne(he);
    }));
  }
  return {
    body: Qe,
    summary: qt,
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
      u || Ce(), f = he ?? null;
    },
    refresh: () => {
      n = "", i.clear(), e.changed();
    }
  };
}
const De = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, tr = (e, t, n, r) => {
  const s = De("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, XB = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, tu = (e) => String(e).padStart(2, "0"), sw = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), GB = (e) => e <= 8 ? 1 : 2;
function qB(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const iw = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, KB = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, If = (e, t, n) => Math.min(n, Math.max(t, e)), YB = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, nu = (e) => Math.cos(e * Math.PI / 180) > 0;
function R2(e) {
  const t = e.layout === "shop", n = De("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", a = !1, u = "", d = !1;
  const f = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let l = f(), g = f(), w = 0, v = 0, x = null;
  function I() {
    if (!x) return;
    const A = l, { body: P, zoom: V, faces: ge } = x;
    if (V.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, x.cd) {
      P.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, P.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const we = -178 * A.lid;
      ge.lid && (ge.lid.style.transform = `translateZ(6px) rotateY(${we.toFixed(2)}deg)`);
      const Xe = nu(A.yaw), at = nu(A.yaw + we);
      j(ge.tray, Xe), j(ge.rear, !Xe), j(ge.out, at && (A.lid > 0.02 || Xe)), j(ge.in, !at && A.lid > 0.02);
    } else {
      P.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const we = nu(A.yaw);
      j(ge.front, we), j(ge.back, !we), ge.rec && (ge.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), ge.wrap && (ge.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const j = (A, P) => {
    if (!A) return;
    const V = P ? "" : "hidden";
    A.style.visibility !== V && (A.style.visibility = V);
  };
  function H(A) {
    w = 0;
    const P = v ? Math.min(0.05, (A - v) / 1e3) : 1 / 60;
    v = A;
    const V = KB() ? 1 : 1 - Math.exp(-P * 9);
    let ge = !1;
    for (const we of Object.keys(l)) {
      const Xe = g[we] - l[we];
      Math.abs(Xe) < (we === "zoom" || we === "lid" || we === "rec" || we === "shift" ? 1e-3 : 0.05) ? l[we] = g[we] : (l[we] += Xe * V, ge = !0);
    }
    I(), ge ? w = requestAnimationFrame(H) : v = 0;
  }
  const L = () => {
    w || (v = 0, w = requestAnimationFrame(H));
  }, D = () => {
    l = { ...g }, I();
  };
  function O(A) {
    const P = /* @__PURE__ */ new Map();
    let V = null, ge = !1, we = 0;
    const Xe = () => {
      const [$e, Ke] = [...P.values()];
      return $e && Ke ? Math.hypot($e.x - Ke.x, $e.y - Ke.y) : 0;
    }, at = () => {
      const [$e] = [...P.values()];
      V = { x: $e.x, y: $e.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: Xe(), zoom: g.zoom };
    };
    A.addEventListener("pointerdown", ($e) => {
      P.set($e.pointerId, { x: $e.clientX, y: $e.clientY }), P.size === 1 && (ge = !1), at();
    }), A.addEventListener("pointermove", ($e) => {
      if (!P.has($e.pointerId) || !V) return;
      if (P.set($e.pointerId, { x: $e.clientX, y: $e.clientY }), P.size >= 2) {
        const It = Xe();
        V.dist > 0 && (g.zoom = If(V.zoom * (It / V.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), ge = !0, D());
        return;
      }
      const Ke = $e.clientX - V.x, Fe = $e.clientY - V.y;
      if (!(!ge && Math.hypot(Ke, Fe) < 6)) {
        if (!ge) {
          ge = !0;
          try {
            A.setPointerCapture($e.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = V.panX + Ke, g.panY = V.panY + Fe) : (g.yaw = V.yaw + Ke * 0.6, $e.pointerType === "mouse" && (g.pitch = If(V.pitch - Fe * 0.3, -35, 35))), D();
      }
    });
    const qe = ($e) => {
      if (P.delete($e.pointerId), P.size) {
        at();
        return;
      }
      if (V = null, ge) {
        se();
        return;
      }
      if ($e.pointerType !== "mouse") {
        const Ke = Date.now();
        Ke - we < 320 ? (U(g.zoom > 1.02 ? 1 : 2.2), we = 0, ge = !0) : we = Ke;
      }
    };
    A.addEventListener("pointerup", qe), A.addEventListener("pointercancel", qe), A.addEventListener("click", ($e) => {
      ge && ($e.stopPropagation(), $e.preventDefault(), ge = !1);
    }, !0), A.addEventListener("dblclick", ($e) => {
      $e.preventDefault(), U(g.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", ($e) => {
      $e.ctrlKey && ($e.preventDefault(), g.zoom = If(g.zoom * Math.exp(-$e.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), D());
    }, { passive: !1 });
  }
  function U(A) {
    g.zoom = A, A === 1 && (g.panX = 0, g.panY = 0), L();
  }
  function se() {
    const A = b();
    if (!A) return;
    const P = !nu(g.yaw);
    P && o !== "back" ? (o = "back", Be(A)) : !P && o === "back" && (o = "front", Be(A));
  }
  const Q = (A, P, V) => (P ? A.style.backgroundImage = `url("${P.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${XB(V)} 45% 32%)`, A), W = (A, P) => Q(De("span", P), e.art(A), A.id), b = () => s ? e.albums().find((A) => A.key === s) : void 0;
  function E(A) {
    const P = tr(`rk-sp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ne(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), V = De("span", "rk-sp-band");
    return V.append(De("span", "rk-sp-t", A.title), ...A.by ? [De("span", "rk-sp-b", A.by)] : []), P.append(W(A, "rk-sp-art"), V), P.setAttribute("aria-expanded", String(s === A.key)), P;
  }
  function Y(A) {
    const P = tr(`rk-lp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ne(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return P.append(W(A, "rk-lp-art")), P.setAttribute("aria-expanded", String(s === A.key)), P;
  }
  function R(A) {
    const P = tr(
      `rk-fc rk-fc--${A.format}${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`,
      "",
      () => ne(A.key),
      [A.title, A.by, A.format === "vinyl" ? "vinyl" : "CD", A.tag, A.badge].filter(Boolean).join(", ")
    ), V = W(A, "rk-fc-art");
    return A.badge && V.append(De("span", "rk-fc-badge", A.badge)), P.append(V, De("b", "rk-fc-t", A.title), ...A.by ? [De("span", "rk-fc-b", A.by)] : [], ...A.tag ? [De("span", "rk-fc-tag", A.tag)] : [], ...A.mark ? [De("span", "rk-fc-mark", A.mark)] : []), P.setAttribute("aria-haspopup", "dialog"), P;
  }
  function ne(A) {
    if (A === null || s === A) {
      s = null, ve(!0);
      return;
    }
    s = A, o = "front", a = !1, d = !0, l = f(), g = f(), ve(!0), requestAnimationFrame(t ? () => {
      var P;
      return (P = n.querySelector(".rk-out .rk-close")) == null ? void 0 : P.focus({ preventScroll: !0 });
    } : () => {
      var P;
      return (P = n.querySelector(".rk-out")) == null ? void 0 : P.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function re(A, P) {
    const V = De("div", `rk-rear ${P}`);
    V.append(De("b", "rk-rear-t", A.title), De("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const ge = De("ol", "rk-songs"), we = GB(A.songs.length);
    ge.style.setProperty("--cols", String(we)), ge.style.setProperty("--rows", String(Math.ceil(A.songs.length / we))), A.songs.forEach((qe, $e) => {
      const Ke = De("li"), Fe = tr("rk-song", "", () => e.play(A, qe.id), `Play ${qe.title}`);
      Fe.dataset.song = String(qe.id), Fe.append(De("span", "rk-n", tu($e + 1)), De("span", "rk-st", qe.title)), Ke.append(Fe), ge.append(Ke);
    });
    const Xe = De("div", "rk-rear-f"), at = De("span", "rk-bars");
    at.setAttribute("aria-hidden", "true");
    for (const qe of qB(A.id)) {
      const $e = De("i");
      $e.style.width = `${qe}px`, at.append($e);
    }
    return Xe.append(De("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), at), V.append(ge, Xe), V;
  }
  function Se(A) {
    const P = tr("rk-cdisc", "", () => e.play(A), `Play ${A.title}`), V = Q(De("span", "rk-cdisc-face"), e.art(A), A.id);
    return V.append(De("b", "rk-cdisc-t", A.title), De("span", "rk-cdisc-b", A.by), De("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), De("span", "rk-hub")), P.append(V), P;
  }
  function Ce(A) {
    const P = De("div", "rk-book"), V = De("div", "rk-book-h");
    V.append(De("b", "", A.title), De("span", "", A.by));
    const ge = De("div", "rk-tiles");
    return ge.style.setProperty("--cols", String(sw(A.songs.length))), ge.style.setProperty("--rows", String(Math.ceil(A.songs.length / sw(A.songs.length)))), A.songs.forEach((we, Xe) => {
      const at = tr("rk-tile", "", () => e.play(A, we.id), `Play ${we.title}`);
      at.dataset.song = String(we.id);
      const qe = De("span", "rk-tile-art"), $e = e.songArt(we.id);
      $e ? Q(qe, $e, A.id) : (Q(qe, e.art(A), A.id), qe.append(De("span", "rk-tile-no", tu(Xe + 1)))), qe.append(De("span", "rk-tile-now", "▶ PLAYING")), at.append(qe, De("span", "rk-tile-t", `${tu(Xe + 1)} · ${we.title}`)), ge.append(at);
    }), P.append(V, ge), P;
  }
  function rt(A) {
    const P = De("div", "rk-stage rk-cdstage"), V = De("div", "rk-zoom"), ge = De("div", "rk-case"), we = De("div", "rk-face rk-tray");
    we.append(Se(A));
    const Xe = re(A, "rk-face rk-cd-rear"), at = De("div", "rk-lid"), qe = De("div", "rk-face rk-lid-out");
    qe.append(W(A, "rk-front-art"), De("span", "rk-hinge")), A.copy && qe.append(De("span", "rk-sticker", `${A.copy} · CD`)), qe.addEventListener("click", () => _e(A, "open"));
    const $e = De("div", "rk-face rk-lid-in");
    return $e.append(Ce(A)), at.append(qe, $e), ge.append(we, Xe, at), V.append(ge), P.append(V), O(P), x = { stage: P, zoom: V, body: ge, faces: { tray: we, rear: Xe, lid: at, out: qe, in: $e }, cd: !0 }, P;
  }
  function N(A) {
    const P = De("div", "rk-stage rk-lpstage"), V = De("div", "rk-zoom"), ge = De("div", "rk-lpwrap"), we = De("div", "rk-jacket"), Xe = tr("rk-rec", "", () => e.play(A), `Play ${A.title}`), at = De("span", "rk-rec-spin");
    at.append(Q(De("span", "rk-rec-label"), e.art(A), A.id), De("span", "rk-rec-hole")), Xe.append(at);
    const qe = De("div", "rk-face rk-jk-front");
    qe.append(W(A, "rk-front-art")), A.copy && qe.append(De("span", "rk-sticker", `${A.copy} · Vinyl`)), qe.addEventListener("click", () => _e(A, o === "out" ? "front" : "out"));
    const $e = re(A, "rk-face rk-jk-back");
    return we.append(Xe, qe, $e), ge.append(we), V.append(ge), P.append(V), O(P), x = { stage: P, zoom: V, body: we, faces: { front: qe, back: $e, rec: Xe, wrap: ge }, cd: !1 }, P;
  }
  function M(A) {
    const P = De("div", "rk-acts"), V = A.format === "cd", ge = [tr("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(A))];
    A.playing && ge.push(tr("rk-btn", "Back to the radio", () => e.stop(A)));
    const we = tr("rk-btn", o === "back" ? "Front" : "Turn over", () => _e(A, o === "back" ? "front" : "back"));
    if (V ? ge.push(tr("rk-btn", o === "open" ? "Close case" : "Open case", () => _e(A, o === "open" ? "front" : "open")), we) : ge.push(tr("rk-btn", o === "out" ? "Record back in" : "Take record out", () => _e(A, o === "out" ? "front" : "out")), we), !t) {
      const $e = tr("rk-btn", "Put away", () => {
        s = null, e.archive(A, !0), ve(!0);
      });
      $e.disabled = e.busy(), ge.push($e);
    }
    P.append(...ge);
    const Xe = [];
    if (V && o === "open") {
      const $e = De("div", "rk-parts");
      $e.setAttribute("role", "group"), $e.setAttribute("aria-label", "What to look at");
      const Ke = [["book", "Booklet"], ["disc", "Disc"], ...iw() ? [["both", "Both"]] : []];
      for (const [Fe, It] of Ke) {
        const Mt = tr("rk-part", It, () => {
          i = Fe, le(), Be(A);
        });
        Mt.setAttribute("aria-pressed", String(i === Fe)), $e.append(Mt);
      }
      Xe.push($e);
    }
    Xe.push(P, De("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const at = V ? o === "open" : o === "out", qe = A.songs.filter(($e) => {
      var Ke;
      return (Ke = A.songNotes) == null ? void 0 : Ke[$e.id];
    });
    if (at && (A.liner || qe.length)) {
      const $e = De("div", "rk-words");
      if ($e.append(De("h4", "rk-words-h", V ? "In the booklet" : "On the inner sleeve")), A.liner) for (const Ke of A.liner.split(/\n{2,}/)) $e.append(De("p", "rk-liner", Ke));
      if (qe.length) {
        const Ke = De("ol", "rk-snotes");
        for (const Fe of qe) {
          const It = De("li");
          It.dataset.song = String(Fe.id), It.append(De("b", "", `${tu(A.songs.indexOf(Fe) + 1)} · ${Fe.title}`), De("p", "", A.songNotes[Fe.id])), Ke.append(It);
        }
        $e.append(Ke);
      }
      Xe.push($e);
    }
    return Xe;
  }
  function le() {
    const A = b();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = YB(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, L();
  }
  function _e(A, P) {
    P === "open" && o !== "open" && (i = iw() ? "both" : "book"), o = P, le(), Be(A);
  }
  function Be(A, P) {
    const V = n.querySelector(".rk-out");
    if (!V) return;
    V.dataset.view = o, V.dataset.part = i, V.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((we) => we.remove());
    const ge = V.querySelector(".rk-detail") ?? V.querySelector(".rk-close");
    for (const we of M(A)) V.insertBefore(we, ge);
    qt();
  }
  function Je(A) {
    var ge;
    const P = De("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    d = !1, P.dataset.view = o, P.dataset.part = i, t && (P.setAttribute("role", "dialog"), P.setAttribute("aria-modal", "true"), P.setAttribute("aria-label", A.title));
    const V = (ge = e.detail) == null ? void 0 : ge.call(e, A);
    return V && V.classList.add("rk-detail"), P.append(
      A.format === "cd" ? rt(A) : N(A),
      ...M(A),
      ...V ? [V] : [],
      tr("rk-close", "✕", () => {
        s = null, ve(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && P.addEventListener("keydown", (we) => {
      we.key === "Escape" && (s = null, ve(!0));
    }), P;
  }
  function qt() {
    const A = e.now(), P = b(), V = !!(P != null && P.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((ge) => ge.classList.toggle("is-now", !!(P != null && P.playing) && Number(ge.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((ge) => ge.classList.toggle("is-spin", V));
  }
  function Qe(A) {
    const P = De("div", "rk-arc");
    if (!A.length)
      return P.append(De("p", "rk-mute", "Nothing put away.")), P;
    for (const V of A) {
      const ge = De("div", "rk-arc-row"), we = De("span", "rk-arc-t");
      we.append(De("b", "", V.title), De("small", "", [V.by, V.format === "vinyl" ? "Vinyl" : "", V.copy].filter(Boolean).join(" · "))), ge.append(W(V, "rk-arc-art"), we, tr("rk-btn", "Back on the rack", () => e.archive(V, !1))), V.removable && ge.append(tr("rk-btn rk-rm", "Remove", () => e.remove(V), `Remove ${V.title} from your player`));
      for (const Xe of ge.querySelectorAll("button")) Xe.disabled = e.busy();
      P.append(ge);
    }
    return P.append(De("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), P;
  }
  function ve(A = !1) {
    var ft, rn, nt, _, oe;
    const P = e.albums(), V = s ? P.find((Z) => Z.key === s) : void 0, ge = JSON.stringify([P.map((Z) => [Z.key, Z.archived, Z.playing, Z.copy, Z.format, Z.tag, Z.badge, Z.mark, !!Z.liner, Z.songNotes ? Object.keys(Z.songNotes).length : 0, !!e.art(Z)]), s, V == null ? void 0 : V.songs.map((Z) => !!e.songArt(Z.id)), a, e.note(), e.busy(), P.length ? "" : ((ft = e.empty) == null ? void 0 : ft.call(e)) ?? ""]), we = ((rn = e.stamp) == null ? void 0 : rn.call(e)) ?? "";
    if (!A && ge === u) {
      if (we !== r && V) {
        r = we;
        const Z = n.querySelector(".rk-out .rk-detail"), k = (nt = e.detail) == null ? void 0 : nt.call(e, V);
        k && k.classList.add("rk-detail"), Z && k ? Z.replaceWith(k) : Z ? Z.remove() : k && ((_ = n.querySelector(".rk-out .rk-close")) == null || _.before(k));
      }
      qt();
      return;
    }
    u = ge, r = we;
    const Xe = P.filter((Z) => !Z.archived), at = P.filter((Z) => Z.archived);
    s && !Xe.some((Z) => Z.key === s) && (s = null), w && (cancelAnimationFrame(w), w = 0), x = null;
    const qe = [], $e = De("div", "rk-head"), Ke = e.heading === void 0 ? "Your albums" : e.heading;
    if (Ke && $e.append(De("h3", "rk-h", Ke)), !t && (at.length || a)) {
      const Z = tr("rk-arc-btn", `Archived (${at.length})`, () => {
        a = !a, s = null, ve(!0);
      });
      Z.setAttribute("aria-expanded", String(a)), $e.append(Z);
    }
    $e.childElementCount && qe.push($e);
    const Fe = e.note();
    Fe && qe.push(De("p", "rk-warn", Fe)), a && qe.push(Qe(at));
    const It = Xe.filter((Z) => Z.format === "cd"), Mt = Xe.filter((Z) => Z.format === "vinyl");
    Xe.length || qe.push(De("p", "rk-mute", ((oe = e.empty) == null ? void 0 : oe.call(e)) ?? (at.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const xt = (Z, k, C, q) => {
      if (!k.length) return;
      const te = De("div", `rk-shelf ${q}`);
      te.setAttribute("role", "list"), te.setAttribute("aria-label", Z);
      for (const Ae of k) {
        const ue = C(Ae);
        ue.setAttribute("role", "listitem"), te.append(ue);
      }
      qe.push(De("p", "rk-lab", `${Z} · ${k.length.toLocaleString()}`), te);
      const fe = k.find((Ae) => Ae.key === s);
      fe && qe.push(Je(fe));
    };
    t ? (xt("CDs", It, R, "rk-faces"), xt("Vinyl", Mt, R, "rk-faces rk-faces--lp")) : (xt("CDs", It, E, "rk-cds"), xt("Vinyl", Mt, Y, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const gt = [...n.querySelectorAll(".rk-shelf")].map((Z) => Z.scrollLeft);
    n.replaceChildren(...qe), [...n.querySelectorAll(".rk-shelf")].forEach((Z, k) => {
      gt[k] && (Z.scrollLeft = gt[k]);
    }), x && (I(), JSON.stringify(l) !== JSON.stringify(g) && L()), qt();
  }
  function Ne() {
    return !t && !e.albums().length ? null : (ve(), n);
  }
  return { render: Ne, takeOut: (A) => ne(A), current: () => s };
}
const aw = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], cw = "xtrata.radio.shop.format.v1", lw = "xtrata.radio.shop.human.v1", WB = 6e4, JB = { single: "Single", ep: "EP", album: "Album" }, Yt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, uw = (e) => Number.isSafeInteger(e) && e >= 0;
function ZB(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !uw(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(uw) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const QB = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), e_ = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, dw = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${Vr(e.edition.terms.price)} STX`, fw = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function t_(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function n_(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(cw) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(lw) === "1", a = (() => {
    try {
      const N = new URLSearchParams(location.search), M = N.get("release");
      return M && N.get("buy") === "1" ? M : null;
    } catch {
      return null;
    }
  })();
  const u = /* @__PURE__ */ new Map();
  let d = null;
  async function f() {
    if (!n) {
      n = !0;
      try {
        const N = await e.json("/radio/release/shop");
        if (!Array.isArray(N == null ? void 0 : N.editions)) throw new Error("unreadable");
        t = { items: N.editions.map(ZB).filter((M) => !!M && QB(M)), at: Date.now(), error: "" };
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
    return t_(N.filter((le) => le.edition.content.format === r && (!i || !!le.edition.human) && (!M || M.split(/\s+/).every((_e) => l(le).includes(_e)))), o);
  }, w = (N) => {
    if (e.owned(N.id) !== void 0) return "In your rack";
    if (N.edition.soldOut) return "Sold out";
    if (N.edition.terms.status === "paused") return "Not on sale";
    if (N.edition.remaining <= 5) return N.edition.remaining === 0 ? "Being bought" : `${N.edition.remaining} left`;
  }, v = (N) => {
    var _e, Be;
    const M = e.owned(N.id), le = N.edition.content.size;
    return {
      key: "e:" + N.id,
      id: N.id,
      title: N.title,
      by: N.subtitle || e.who(N.artist),
      format: N.edition.content.format,
      songs: Or(N).map((Je) => ({ id: Je.id, title: Je.title || `#${Je.id}` })),
      ...typeof M == "number" ? { copy: `No. ${M} of ${le.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing(N),
      tag: dw(N) + (fw(N) > 0n ? " · plays incl." : ""),
      ...w(N) ? { badge: w(N) } : {},
      ...N.edition.human ? { mark: "Human made" } : {},
      ...(_e = N.edition.content.notes) != null && _e.liner ? { liner: N.edition.content.notes.liner } : {},
      ...(Be = N.edition.content.songNotes) != null && Be.length ? { songNotes: Object.fromEntries(N.edition.content.songNotes.map((Je) => [Je.id, Je.note])) } : {}
    };
  }, x = () => (u.clear(), g().map((N) => (u.set("e:" + N.id, N), v(N))));
  function I(N) {
    var Ne, he;
    const M = u.get(N.key);
    if (!M) return null;
    const le = M.edition, _e = le.content.size, Be = Yt("div", "", "shp-deal");
    if (Be.append(Yt("p", [le.name, le.content.format === "vinyl" ? "Vinyl" : "CD", JB[le.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Be.append(Yt("h3", M.title, "shp-t")), Be.append(Yt("p", `Released by ${M.subtitle ? `${M.subtitle} · ` : ""}${e.who(M.artist)}`, "shp-by")), le.human) {
      const de = Yt("details", "", "shp-human"), A = le.human.how === "declared" && le.human.at ? ` · declared later, ${new Date(le.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      de.append(Yt("summary", `✋ Human made${A}`), Yt("p", `Declared and signed by the artist. ${le.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Be.append(de);
    }
    const Je = Yt("p", "", "shp-price");
    Je.append(Yt("b", dw(M))), fw(M) > 0n && Je.append(Yt("span", ` + about ${(le.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Be.append(Je);
    const qt = le.soldOut ? `Sold out · all ${_e.toLocaleString()} copies have gone` : `${le.sold.toLocaleString()} of ${_e.toLocaleString()} sold · ${le.remaining.toLocaleString()} left${le.reserved ? ` (${le.reserved.toLocaleString()} being paid for)` : ""}`;
    Be.append(Yt("p", qt, le.soldOut ? "shp-count is-out" : "shp-count"));
    const Qe = e.owned(M.id);
    if (le.terms.status === "paused" && Qe === void 0) Be.append(Yt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Qe !== void 0 || e_(M)) {
      const de = Yt("div", "", "shp-buy");
      de.append(...e.buyBox(M)), Be.append(de);
    }
    const ve = le.content.notes ?? {};
    if ((Ne = le.shopNote) != null && Ne.text) {
      const de = Yt("div", "", "shp-words shp-note");
      de.append(Yt("h4", "From the artist"), ...le.shopNote.text.split(/\n{2,}/).map((A) => Yt("p", A))), Be.append(de);
    }
    if (ve.genre && Be.append(Yt("p", ve.genre, "shp-genre")), ve.description) {
      const de = Yt("div", "", "shp-words");
      de.append(Yt("h4", "About it"), ...ve.description.split(/\n{2,}/).map((A) => Yt("p", A))), Be.append(de);
    }
    if (ve.credits) {
      const de = Yt("div", "", "shp-words");
      de.append(Yt("h4", "Credits"), ...ve.credits.split(/\n+/).map((A) => Yt("p", A))), Be.append(de);
    }
    return (ve.liner || (he = le.content.songNotes) != null && he.length) && Be.append(Yt("p", le.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Be;
  }
  const j = R2({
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
      const le = u.get(N.key);
      le && e.play(le, M);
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
    detail: I,
    stamp: () => `${e.buyState()}|${t.at}`,
    empty: () => t.items ? t.error ? t.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : t.error || "Opening the shop…"
  }), H = Yt("div", "", "shp"), L = Yt("div", "", "shp-top"), D = Yt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), O = Yt("div", "", "shp-fmt");
  O.setAttribute("role", "tablist"), O.setAttribute("aria-label", "Shelves");
  const U = (N) => {
    const M = Yt("button", "", "shp-fmt-b");
    return M.type = "button", M.setAttribute("role", "tab"), M.dataset.f = N, M.onclick = () => {
      r !== N && (r = N, e.store.set(cw, N), j.takeOut(null), Se(), e.changed());
    }, M;
  }, se = U("cd"), Q = U("vinyl");
  O.append(se, Q);
  const W = Yt("div", "", "shp-find"), b = Yt("input");
  b.type = "search", b.placeholder = "Search the shop", b.autocomplete = "off", b.spellcheck = !1, b.setAttribute("aria-label", "Search the shop"), b.oninput = () => {
    s = b.value, j.takeOut(null), e.changed();
  };
  const E = Yt("select");
  E.setAttribute("aria-label", "Sort");
  for (const [N, M] of aw) {
    const le = Yt("option", M);
    le.value = N, E.append(le);
  }
  E.onchange = () => {
    var N;
    o = ((N = aw.find(([M]) => M === E.value)) == null ? void 0 : N[0]) ?? "new", e.changed();
  };
  const Y = Yt("label", "", "shp-hm"), R = Yt("input");
  R.type = "checkbox", R.checked = i, R.onchange = () => {
    i = R.checked, e.store.set(lw, i ? "1" : null), j.takeOut(null), Se(), e.changed();
  }, Y.append(R, document.createTextNode(" Human made only")), Y.title = "Only editions whose artist declared and signed that the music is human made", W.append(b, E);
  const ne = Yt("a", "Walk into the 3D record shop ↗", "shp-walk");
  ne.href = e.walkUrl, ne.target = "_blank", ne.rel = "noopener", L.append(D, O, W, Y);
  const re = Yt("div", "", "shp-body");
  H.append(L, re, ne);
  function Se() {
    const N = t.items ?? [], M = (le) => N.filter((_e) => _e.edition.content.format === le && (!i || !!_e.edition.human)).length;
    se.textContent = t.items ? `CDs · ${M("cd")}` : "CDs", Q.textContent = t.items ? `Vinyl · ${M("vinyl")}` : "Vinyl";
    for (const le of [se, Q]) le.setAttribute("aria-selected", String(le.dataset.f === r));
  }
  function Ce(N) {
    if (!N) {
      const le = j.current();
      return le && (d = le, j.takeOut(null)), H;
    }
    if (d) {
      const le = d;
      d = null, (u.has(le) || g().some((_e) => "e:" + _e.id === le)) && (j.render(), j.takeOut(le));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : WB) && f(), a && t.items) {
      const le = t.items.find((_e) => _e.id === a);
      if (a = null, le) {
        r = le.edition.content.format, s = "", b.value = "", Se();
        const _e = j.render();
        _e && re.firstChild !== _e && re.replaceChildren(_e), j.takeOut("e:" + le.id);
      }
    }
    Se();
    const M = j.render();
    return M && re.firstChild !== M && re.replaceChildren(M), H;
  }
  return { render: Ce, wants: () => !!a };
}
const hw = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, r_ = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, o_ = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, pw = { cd: "CD", vinyl: "Vinyl" }, Lf = 1e4, Ni = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, Cf = 500, s_ = 1e3, Tf = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, Nf = "v1", i_ = {
  "per-song": "Each sale, after the plays share, is split equally by song and paid to whoever holds each song’s master at the time of the sale. A master is for holding, not trading: if any song’s master is listed for sale, sales of this edition pause for everyone until it is back in a wallet, and no share is paid while it is listed."
}, a_ = 10000n, c_ = (e) => Number(e / Gn(uo)), l_ = 3e4, ae = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, an = (e, t, n, r) => {
  const s = ae("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, u_ = 5 * 6e4, ru = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), d_ = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", gw = { single: "Single", ep: "EP", album: "Album" }, Bi = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, ou = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= m2 && r <= w2 ? r.toString() : null;
}, yw = (e) => e === "0" ? "" : Bi(e).replace(/ STX$/, ""), Bf = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= a_ ? r.toString() : null;
}, bo = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, f_ = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, _f = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), Mf = (e) => `about ${c_(BigInt(e)).toLocaleString()} plays`;
function h_(e, t) {
  let n, r = null, s = null, o = null, i = !1, a = !1, u = !1, d = !1, f = "";
  const l = /* @__PURE__ */ new Map();
  let g = "", w = [];
  const v = (_) => {
    var oe;
    return (((oe = t.others) == null ? void 0 : oe.call(t)) ?? []).filter((Z, k, C) => Z !== _ && C.indexOf(Z) === k);
  }, x = (_) => {
    var oe;
    return ((oe = t.who) == null ? void 0 : oe.call(t, _)) ?? `${_.slice(0, 6)}…${_.slice(-4)}`;
  }, I = (_) => {
    var Z;
    const oe = (Z = r == null ? void 0 : r.find((k) => k.id === _)) == null ? void 0 : Z.holder;
    return oe && oe !== n ? oe : null;
  };
  let j = null, H = -1 / 0, L = !1, D, O = "closed", U = _f(), se = null, Q = "", W = "", b = "", E = null, Y = !1, R = !1, ne = 0, re = "";
  Zc(() => {
    r != null && r.length && (ne++, xt());
  });
  const Se = () => {
    ne++, xt();
  }, Ce = (_, oe) => {
    const Z = `${_}:${oe}`;
    Z !== D && (D = Z, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: oe, release: _ } })));
  };
  async function rt(_) {
    var Ae, ue, ke;
    if (L) return;
    L = !0, R || (R = !0, t.json("/radio/release/config").then((Pe) => {
      Y = (Pe == null ? void 0 : Pe.playsIncluded) === !0, ne++, t.changed();
    }, () => {
      R = !1;
    }));
    const oe = v(_);
    g = oe.join(",");
    const [Z, k, C, q, te] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(_)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(_)}`),
      j ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      O !== "closed" ? N(_) : Promise.resolve(null),
      Promise.allSettled(oe.map((Pe) => t.json(`/radio/release/songs?wallet=${encodeURIComponent(Pe)}`)))
    ]);
    if (L = !1, _ !== n) return;
    H = t.now();
    const fe = (Pe, pe) => Pe.songs.filter((Le) => Number.isSafeInteger(Le == null ? void 0 : Le.id) && typeof (Le == null ? void 0 : Le.title) == "string").map((Le) => ({ id: Le.id, title: Le.title, artist: typeof Le.artist == "string" ? Le.artist : "", holder: pe }));
    if (Z.status === "fulfilled" && Array.isArray((Ae = Z.value) == null ? void 0 : Ae.songs)) {
      const Pe = fe(Z.value, _);
      w = [], te.status === "fulfilled" && te.value.forEach((pe, Le) => {
        var ot;
        if (pe.status === "fulfilled" && Array.isArray((ot = pe.value) == null ? void 0 : ot.songs))
          for (const yt of fe(pe.value, oe[Le])) Pe.some(($) => $.id === yt.id) || Pe.push(yt);
        else w.push(oe[Le]);
      }), r = Pe, i = !1;
    } else i = !0;
    if (k.status === "fulfilled" && Array.isArray((ue = k.value) == null ? void 0 : ue.releases) ? (s = k.value.releases, a = !1) : a = !0, C.status === "fulfilled" && C.value) {
      const Pe = /* @__PURE__ */ new Map();
      for (const pe of Array.isArray((ke = C.value) == null ? void 0 : ke.tracks) ? C.value.tracks : []) {
        const Le = Number(pe == null ? void 0 : pe.id);
        Number.isSafeInteger(Le) && Pe.set(Le, { plays: Number.isFinite(pe == null ? void 0 : pe.paid_plays) ? pe.paid_plays : null, likes: Number.isFinite(pe == null ? void 0 : pe.onchain_likes) ? pe.onchain_likes : null });
      }
      j = Pe, u = !1;
    } else C.status === "rejected" && (u = !0);
    q.status === "fulfilled" && q.value ? (o = q.value, d = !1) : q.status === "rejected" && (d = !0), ne++, t.changed();
  }
  async function N(_) {
    const oe = async (C) => {
      const q = await t.json(`/radio/release/images?wallet=${encodeURIComponent(C)}`);
      if (!Array.isArray(q == null ? void 0 : q.images)) throw new Error("unreadable");
      return q.images.filter((te) => Number.isSafeInteger(te));
    }, Z = await oe(_), k = await Promise.allSettled(v(_).map(oe));
    return [.../* @__PURE__ */ new Set([...Z, ...k.flatMap((C) => C.status === "fulfilled" ? C.value : [])])];
  }
  const M = () => {
    H = -1 / 0, t.changed();
  }, le = (_) => /Cancelled in the listening wallet|cancel/i.test((_ == null ? void 0 : _.message) ?? "");
  async function _e(_, oe) {
    var Z;
    if (!Q) {
      if (!t.signEdition) {
        b = "Signing is not available here.", Se();
        return;
      }
      Q = _, b = "", W = "", Se();
      try {
        return await oe();
      } catch (k) {
        b = le(k) ? "Not signed. Nothing changed." : (k == null ? void 0 : k.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        Q = "", (Z = t.show) == null || Z.call(t, "masters"), Se();
      }
    }
  }
  function Be() {
    const _ = U, oe = Number(_.size), Z = _.free ? "0" : ou(_.price), k = (Ae) => (b = Ae, Se(), null);
    if (!_.tracks.length) return k("Choose at least one song.");
    if (!_.title.trim()) return k("Give it a title.");
    if (_.cover === null) return k("Choose a cover.");
    if (!Number.isSafeInteger(oe) || oe < 1 || oe > Lf) return k(`Copies: 1 to ${Lf.toLocaleString()}.`);
    if (Z === null) return k("A price is free, or 0.1 to 1,000 STX.");
    const C = Y && _.withPlays && Z !== "0" ? Bf(_.plays) : "0";
    if (C === null || C !== "0" && BigInt(C) >= BigInt(Z)) return k("Plays included: at least 0.01 STX, and less than the price.");
    const q = Object.fromEntries(["genre", "description", "credits"].map((Ae) => [Ae, _[Ae].trim()]).filter(([, Ae]) => Ae));
    if (_.liner.trim() && (q.liner = _.liner.trim()), _.liner.trim().length > Ni.liner) return k(`Liner notes: up to ${Ni.liner.toLocaleString()} characters.`);
    const te = _.tracks.filter((Ae) => (_.songNotes[Ae] ?? "").trim()).map((Ae) => ({ id: Ae, note: _.songNotes[Ae].trim() }));
    if (te.some((Ae) => Ae.note.length > Cf)) return k(`A song note: up to ${Cf} characters.`);
    const fe = _.tracks.some((Ae) => I(Ae));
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
        ...te.length ? { songNotes: te } : {},
        ..._.human ? { humanMade: Nf } : {},
        ...fe ? { payout: "per-song" } : {}
      },
      terms: { price: Z, status: _.start, inShop: _.inShop, ...C !== "0" ? { plays: C } : {} }
    };
  }
  async function Je() {
    const _ = Be();
    if (!(!_ || Q)) {
      Q = "Checking your edition…", b = "", Se();
      try {
        se = await t.json("/radio/release/edition/prepare", ru({ draft: _.draft })), O = "review";
      } catch (oe) {
        b = (oe == null ? void 0 : oe.message) || "Your edition could not be checked just now.";
      } finally {
        Q = "", Se();
      }
    }
  }
  async function qt() {
    var k;
    const _ = Be();
    if (!_ || !se) return;
    const oe = se.content, Z = await _e("Waiting for your player…", async () => {
      var q;
      (q = t.show) == null || q.call(t, "you");
      const C = await t.signEdition("create", oe, _.terms);
      return Q = "Saving your edition…", Se(), t.json("/radio/release/edition/create", ru({ content: C.content, signature: C.signature, terms: C.terms, termsSignature: C.termsSignature }));
    });
    if (!Z) {
      b && /changed since|would now be/.test(b) && (O = "form");
      return;
    }
    W = `Made ✓ ${((k = Z == null ? void 0 : Z.edition) == null ? void 0 : k.label) ?? se.name}. ${_.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, O = "closed", U = _f(), se = null, M();
  }
  async function Qe(_, oe) {
    var te, fe;
    const Z = _.edition, k = { price: Z.terms.price, status: Z.terms.status, inShop: Z.terms.inShop, ...Z.terms.plays && Z.terms.plays !== "0" ? { plays: Z.terms.plays } : {}, ...oe };
    k.plays === "0" && delete k.plays;
    const C = await _e("Waiting for your player…", async () => {
      var ue;
      (ue = t.show) == null || ue.call(t, "you");
      const Ae = await t.signEdition("terms", Z.content, k);
      return Q = "Saving…", Se(), t.json("/radio/release/edition/terms", ru({ request: Ae.terms, signature: Ae.termsSignature }));
    });
    if (!C) return;
    E = null;
    const q = ((fe = (te = C == null ? void 0 : C.edition) == null ? void 0 : te.terms) == null ? void 0 : fe.status) ?? k.status;
    W = q === "ended" ? `${Z.label} has ended. No more copies will be sold.` : `Saved ✓ ${Z.label}: ${Bi(k.price)}, ${q === "on-sale" ? "on sale" : "paused"}${k.inShop ? ", in the shop" : ""}.`, M();
  }
  async function ve(_, oe, Z) {
    const k = _.edition;
    if (!t.signStatement) {
      b = "Signing is not available here.", Se();
      return;
    }
    await _e("Waiting for your player…", async () => {
      var te;
      (te = t.show) == null || te.call(t, "you");
      const q = await t.signStatement(oe, k.content, Z);
      return Q = "Saving…", Se(), t.json(oe === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", ru({ request: q.request, signature: q.signature }));
    }) && (E = null, W = oe === "human" ? `Declared ✓ ${k.label} is human made, for good.` : Z ? `Saved ✓ The shop note for ${k.label} is up.` : `Saved ✓ The shop note for ${k.label} is gone.`, M());
  }
  function Ne(_) {
    const oe = ae("span", "mst-art"), Z = _ ? vo(String(_)) : "";
    if (Z) {
      const k = document.createElement("img");
      k.src = Z, k.alt = "", k.decoding = "async", oe.append(k);
    }
    return oe;
  }
  function he(_) {
    const oe = ae("li", "mst-song"), Z = an("mst-play", "", () => t.play(_.id));
    Z.setAttribute("aria-label", `Play ${_.title}`);
    const k = ae("span", "mst-txt");
    k.append(ae("b", "", _.title), ae("small", "", [_.artist, `#${_.id}`, _.holder && _.holder !== n ? `in ${x(_.holder)}` : ""].filter(Boolean).join(" · ")));
    const C = j == null ? void 0 : j.get(_.id), q = ae("span", "mst-stats");
    return j && C ? (q.append(ae("span", "", C.plays === null ? "▶ –" : `▶ ${C.plays.toLocaleString()}`), ae("span", "", C.likes === null ? "♥ –" : `♥ ${C.likes.toLocaleString()}`)), q.title = `${C.plays === null ? "Paid plays unavailable" : bo(C.plays, "paid play")} · ${C.likes === null ? "likes unavailable" : bo(C.likes, "like")}`) : (u || j) && q.append(ae("span", "mst-mute", "Plays unavailable")), Z.append(Ne(_.id), k, q), oe.append(Z), oe;
  }
  function de(_) {
    var q;
    const oe = ae("li", "mst-rel"), Z = ae("span", "mst-txt"), k = _.tracks.length;
    Z.append(ae("b", "", _.title), ae("small", "", `${d_(k)} · ${bo(k, "song")}`));
    const C = ae("span", "mst-facts");
    return C.append(ae("span", "mst-price", Bi(_.price))), _.price !== "0" && C.append(ae("span", "", `${bo(_.sold, "sold", "sold")}`)), C.append(ae("span", "", `In ${bo(_.added, "player")}`)), oe.append(Ne(_.cover ?? ((q = _.tracks[0]) == null ? void 0 : q.id)), Z, C), oe;
  }
  function A(_) {
    var Pe, pe;
    const oe = _.edition, Z = oe.content, k = oe.terms, C = ae("li", "mst-ed");
    C.dataset.ed = _.id;
    const q = ae("div", "mst-rel"), te = ae("span", "mst-txt");
    te.append(ae("b", "", Z.title), ae("small", "", `${oe.name} · ${pw[Z.format]} · ${gw[Z.kind]} · ${bo(Z.tracks.length, "song")}`));
    const fe = ae("span", "mst-facts");
    fe.append(ae("span", "mst-price", Bi(k.price)), ae("span", "", `${oe.sold.toLocaleString()} of ${Z.size.toLocaleString()} sold`));
    const Ae = k.status === "ended" ? f_[k.endedReason ?? "artist"] : k.status === "on-sale" ? k.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (k.plays && k.plays !== "0" && fe.append(ae("span", "", `+ ${Mf(k.plays)}`)), oe.human && fe.append(ae("span", "mst-human", oe.human.how === "declared" ? "Human made · declared later" : "Human made")), fe.append(ae("span", `mst-state mst-${k.status}`, Ae)), q.append(Ne(Z.cover), te, fe), C.append(q), (Pe = oe.shopNote) != null && Pe.text && k.status !== "ended" && C.append(ae("p", "mst-note", `Shop note: “${oe.shopNote.text}”`)), k.status === "ended") return C;
    const ue = ae("div", "mst-acts"), ke = !!Q;
    if ((E == null ? void 0 : E.id) === _.id && E.step === "price") {
      const Le = ae("label", "mst-inline"), ot = ae("input", "mst-in");
      ot.inputMode = "decimal", ot.value = E.price, ot.dataset.k = `price-${_.id}`, ot.placeholder = "0 = free", ot.setAttribute("aria-label", "New price in STX (0 for free)"), ot.oninput = () => {
        E && (E.price = ot.value);
      }, Le.append(ot, ae("span", "mst-unit", "STX"));
      const yt = [];
      if (Y || k.plays && k.plays !== "0") {
        const $ = ae("label", "mst-inline"), G = ae("input", "mst-in");
        G.inputMode = "decimal", G.value = E.plays, G.dataset.k = `plays-${_.id}`, G.placeholder = "0 = album only", G.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), G.oninput = () => {
          E && (E.plays = G.value);
        }, $.append(ae("span", "mst-unit", "of it as plays"), G, ae("span", "mst-unit", "STX")), yt.push($);
      }
      ue.append(Le, ...yt, an("mst-go", "Sign new price", () => {
        const $ = (E == null ? void 0 : E.price.trim()) ?? "", G = $ === "" || $ === "0" ? "0" : ou($);
        if (G === null) {
          b = "A price is free (0), or 0.1 to 1,000 STX.", Se();
          return;
        }
        const ie = (E == null ? void 0 : E.plays.trim()) ?? "", J = !yt.length || ie === "" || ie === "0" || G === "0" ? "0" : Bf(ie);
        if (J === null || J !== "0" && BigInt(J) >= BigInt(G)) {
          b = "Plays included: at least 0.01 STX, and less than the price.", Se();
          return;
        }
        Qe(_, { price: G, plays: J });
      }, `save-${_.id}`), an("mst-ghost", "Keep it", () => {
        E = null, Se();
      }));
    } else if ((E == null ? void 0 : E.id) === _.id && E.step === "human")
      ue.append(
        ae("span", "mst-warn", `Declare it human made, for good? ${Tf[Nf]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        an("mst-go", "Declare human made", () => void ve(_, "human"), `human-${_.id}`),
        an("mst-ghost", "Not now", () => {
          E = null, Se();
        })
      );
    else if ((E == null ? void 0 : E.id) === _.id && E.step === "note") {
      const Le = ae("textarea", "mst-in");
      Le.maxLength = s_, Le.value = E.note ?? "", Le.dataset.k = `note-${_.id}`, Le.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", Le.setAttribute("aria-label", "Shop note"), Le.oninput = () => {
        E && (E.note = Le.value);
      }, ue.append(
        Le,
        an("mst-go", (E.note ?? "").trim() || !oe.shopNote ? "Sign note" : "Take the note away", () => void ve(_, "note", ((E == null ? void 0 : E.note) ?? "").trim()), `note-save-${_.id}`),
        an("mst-ghost", "Keep it", () => {
          E = null, Se();
        })
      );
    } else (E == null ? void 0 : E.id) === _.id && E.step === "end" ? ue.append(
      ae("span", "mst-warn", `End it for good? The ${oe.remaining.toLocaleString()} unsold ${oe.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      an("mst-danger", "End for good", () => void Qe(_, { status: "ended" })),
      an("mst-ghost", "Keep it", () => {
        E = null, Se();
      })
    ) : ue.append(
      an("mst-ghost", "Change price", () => {
        E = { id: _.id, step: "price", price: yw(k.price) || "0", plays: k.plays && k.plays !== "0" ? yw(k.plays) : "0" }, b = "", Se();
      }, `price-open-${_.id}`),
      an("mst-ghost", k.status === "on-sale" ? "Pause" : "Put on sale", () => void Qe(_, { status: k.status === "on-sale" ? "paused" : "on-sale" })),
      an("mst-ghost", k.inShop ? "Take out of shop" : "Put in shop", () => void Qe(_, { inShop: !k.inShop })),
      an("mst-ghost", (pe = oe.shopNote) != null && pe.text ? "Change shop note" : "Add shop note", () => {
        var Le;
        E = { id: _.id, step: "note", price: "", plays: "", note: ((Le = oe.shopNote) == null ? void 0 : Le.text) ?? "" }, b = "", Se();
      }, `note-open-${_.id}`),
      ...oe.human ? [] : [an("mst-ghost", "Declare human made…", () => {
        E = { id: _.id, step: "human", price: "", plays: "" }, b = "", Se();
      }, `human-open-${_.id}`)],
      an("mst-ghost mst-end", "End…", () => {
        E = { id: _.id, step: "end", price: "", plays: "" }, b = "", Se();
      })
    );
    for (const Le of ue.querySelectorAll("button")) Le.disabled = ke;
    return C.append(ue), C;
  }
  function P(_, oe, Z) {
    const k = ae("div", "mst-f");
    return _ && k.append(ae("span", "mst-fl", _)), k.append(Z), oe && k.append(ae("small", "mst-hint", oe)), k;
  }
  function V(_, oe, Z = "", k = !1) {
    const C = ae(k ? "textarea" : "input", "mst-in");
    return C.maxLength = oe, C.value = String(U[_]), C.placeholder = Z, C.dataset.k = `d-${_}`, C.oninput = () => {
      U[_] = C.value;
    }, C;
  }
  function ge(_, oe) {
    const Z = ae("div", "mst-seg");
    Z.setAttribute("role", "radiogroup");
    for (const [k, C] of oe) {
      const q = an("mst-segb", C, () => {
        U[_] = k, Se();
      }, `d-${_}-${k}`);
      q.setAttribute("role", "radio"), q.setAttribute("aria-checked", String(U[_] === k)), Z.append(q);
    }
    return Z;
  }
  const we = (_, oe) => ((_ == null ? void 0 : _.title) || "").trim() || `Untitled #${oe}`;
  function Xe() {
    return [n, ...v(n)].map((Z) => ({ wallet: Z, songs: (r ?? []).filter((k) => (k.holder ?? n) === Z) })).filter((Z) => Z.songs.length);
  }
  const at = (_) => _ === n ? "This player" : x(_), qe = (_) => {
    const oe = U.tracks.indexOf(_);
    U.tracks = oe >= 0 ? U.tracks.filter((Z) => Z !== _) : [...U.tracks, _], U.cover !== null && !U.tracks.includes(U.cover) && !(o ?? []).includes(U.cover) && (U.cover = null), U.cover === null && U.tracks.length && !(o ?? []).length && (U.cover = U.tracks[0]), b = "", Se();
  }, $e = (_, oe) => {
    const Z = _ + oe;
    if (Z < 0 || Z >= U.tracks.length) return;
    const k = [...U.tracks];
    [k[_], k[Z]] = [k[Z], k[_]], U.tracks = k, Se();
  };
  let Ke = null;
  function Fe(_) {
    const oe = t.audition, Z = oe.state(_.id), k = an(`mst-hear${Z === "playing" ? " on" : ""}`, Z === "playing" ? "❚❚" : Z === "loading" ? "…" : "▶", () => {
      const C = oe.state(_.id);
      oe.toggle(_.id), Ke && (clearTimeout(Ke), Ke = null), (C === "idle" || C === "error") && (Ke = setTimeout(() => {
        oe.state(_.id) !== "idle" && oe.stop(), Ke = null;
      }, l_));
    }, `hear-${_.id}`);
    return k.setAttribute("aria-label", `${Z === "playing" ? "Stop" : "Hear"} ${we(_, _.id)}`), Z === "error" && (k.title = "This song could not be played just now"), k;
  }
  function It() {
    const _ = ae("div", "mst-picker");
    if (U.tracks.length) {
      const te = ae("ol", "mst-order");
      U.tracks.forEach((fe, Ae) => {
        const ue = r == null ? void 0 : r.find(($) => $.id === fe), ke = I(fe), Pe = ae("li", "mst-ord"), pe = ae("span", "mst-ordt");
        pe.append(ae("b", "", we(ue, fe)), ae("small", "", [ue == null ? void 0 : ue.artist, ke ? `in ${x(ke)}` : ""].filter(Boolean).join(" · ")));
        const Le = an("mst-ordb", "↑", () => $e(Ae, -1), `ord-up-${fe}`);
        Le.disabled = Ae === 0, Le.setAttribute("aria-label", `Move ${we(ue, fe)} up`);
        const ot = an("mst-ordb", "↓", () => $e(Ae, 1), `ord-down-${fe}`);
        ot.disabled = Ae === U.tracks.length - 1, ot.setAttribute("aria-label", `Move ${we(ue, fe)} down`);
        const yt = an("mst-ordb", "✕", () => qe(fe), `ord-out-${fe}`);
        yt.setAttribute("aria-label", `Take ${we(ue, fe)} out`), Pe.append(ae("span", "mst-no", String(Ae + 1)), Ne(fe), pe, Le, ot, yt), te.append(Pe);
      }), _.append(ae("p", "mst-sub", `Running order · ${bo(U.tracks.length, "song")}`), te);
    }
    const oe = ae("input", "mst-in mst-search");
    oe.type = "search", oe.placeholder = "Search by title, artist, wallet or #number", oe.value = f, oe.dataset.k = "song-search", oe.setAttribute("aria-label", "Search your songs"), oe.oninput = () => {
      f = oe.value, Se();
    }, _.append(oe);
    const Z = f.trim().toLowerCase().replace(/^#/, ""), k = ae("div", "mst-pickbox");
    k.dataset.scroll = "songs";
    let C = 0;
    const q = Xe();
    for (const [te, fe] of q.entries()) {
      const Ae = (ot) => !Z || `${we(ot, ot.id)} ${ot.artist} ${at(fe.wallet)} ${ot.id}`.toLowerCase().includes(Z), ue = fe.songs.filter(Ae);
      if (!ue.length) continue;
      C += ue.length;
      const ke = fe.songs.filter((ot) => U.tracks.includes(ot.id)).length, Pe = ae("details", "mst-grp");
      Pe.dataset.g = fe.wallet, Pe.open = Z ? !0 : l.get(fe.wallet) ?? (te === 0 || ke > 0 || q.length === 1), Pe.ontoggle = () => {
        Z || l.set(fe.wallet, Pe.open);
      };
      const pe = ae("summary", "mst-grph");
      pe.append(ae("b", "", at(fe.wallet)), ae("span", "", ` · ${bo(fe.songs.length, "song")}${ke ? ` · ${ke} picked` : ""}`));
      const Le = ae("ol", "mst-pick");
      for (const ot of ue) {
        const yt = U.tracks.indexOf(ot.id), $ = an(`mst-pk${yt >= 0 ? " on" : ""}`, "", () => qe(ot.id), `pick-${ot.id}`);
        $.setAttribute("aria-pressed", String(yt >= 0));
        const G = ae("span", "mst-pkt");
        G.append(ae("b", "", we(ot, ot.id)), ae("small", "", [ot.artist, `#${ot.id}`].filter(Boolean).join(" · "))), $.append(ae("span", "mst-no", yt >= 0 ? String(yt + 1) : "+"), Ne(ot.id), G);
        const ie = ae("li", "mst-pkrow");
        ie.append($), t.audition && ie.append(Fe(ot)), Le.append(ie);
      }
      Pe.append(pe, Le), k.append(Pe);
    }
    return C || k.append(ae("p", "mst-mute", Z ? `No songs match “${f.trim()}”.` : "No songs to choose from.")), _.append(k), _;
  }
  function Mt() {
    var ie, J, ee, Ee;
    const _ = ae("section", "mst-make");
    if (_.setAttribute("aria-label", "Make an edition"), O === "review" && se) {
      const ce = se.content, be = U, Ie = be.free ? "Free" : Bi(ou(be.price) ?? "x");
      _.append(ae("h4", "mst-mh", "Review your release"));
      const ht = ae("div", "mst-rel"), et = ae("span", "mst-txt");
      et.append(ae("b", "", ce.title), ae("small", "", `${se.name} · ${pw[ce.format]} · ${gw[ce.kind]}`)), ht.append(Ne(ce.cover), et);
      const mt = ae("ol", "mst-tl");
      for (const dt of ce.tracks) {
        const Kt = I(dt);
        mt.append(ae("li", "", `${((ie = r == null ? void 0 : r.find((Sn) => Sn.id === dt)) == null ? void 0 : ie.title) ?? `#${dt}`}${Kt ? ` · in ${x(Kt)}` : ""}`));
      }
      const Bt = ae("ul", "mst-sum");
      for (const dt of [
        `${ce.size.toLocaleString()} ${ce.size === 1 ? "copy" : "copies"}, numbered 1 to ${ce.size.toLocaleString()}. One per player.`,
        (() => {
          const Kt = Y && be.withPlays && !be.free ? Bf(be.plays) : null, Sn = ce.payout ? "split equally by song between the wallets that hold them" : "paid straight to this player";
          return `${Ie === "Free" ? "Free" : Kt ? `${Ie} each: ${Bi((BigInt(ou(be.price) ?? "0") - BigInt(Kt)).toString())} ${Sn}, and ${Bi(Kt)} into the buyer's player as ${Mf(Kt)} of this album` : `${Ie} each, ${Sn}`}. ${be.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${be.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        ce.art.length ? `Includes ${bo(ce.art.length, "piece")} of artwork this player holds.` : "",
        ce.notes.liner || (J = ce.songNotes) != null && J.length ? `Printed in it: ${[ce.notes.liner ? "liner notes" : "", (ee = ce.songNotes) != null && ee.length ? bo(ce.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        ce.humanMade ? `You declare it human made. ${Tf[ce.humanMade]}` : "",
        ce.payout ? `Paid per song: ${ce.tracks.filter((Kt) => I(Kt)).length} of its songs are in your other wallets (${[...new Set(ce.tracks.map(I).filter((Kt) => !!Kt))].map(x).join(", ")}). ${i_[ce.payout]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) Bt.append(ae("li", "", dt));
      _.append(ht, mt, Bt, ae("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const Ct = ae("div", "mst-acts");
      return Ct.append(an("mst-go", "Sign in my player", () => void qt(), "sign"), an("mst-ghost", "Back", () => {
        O = "form", se = null, b = "", Se();
      })), _.append(Ct), _;
    }
    const oe = (ce, be) => _.append(ae("h5", "mst-step", `${ce} · ${be}`));
    oe(1, "Songs"), _.append(P("", U.tracks.some((ce) => I(ce)) ? "Tap ▶ to hear the opening, tap a song to add it. With songs from your other wallets, each sale is split equally by song between the wallets that hold them. Masters are for holding: listing one for sale pauses this release." : "Tap ▶ to hear the opening, tap a song to add it. One song is a single, a few an EP, more an album.", It())), w.length && _.append(ae("p", "mst-warn", `Songs in ${w.map(x).join(", ")} could not be read just now, so they are not offered.`)), oe(2, "Title and artwork"), _.append(P("Title", "", V("title", 60, "Name of the release")));
    const Z = ae("div", "mst-covers");
    Z.dataset.scroll = "covers";
    const k = [.../* @__PURE__ */ new Set([...U.tracks, ...o ?? []])];
    for (const ce of k) {
      const be = an(`mst-cv${U.cover === ce ? " on" : ""}`, "", () => {
        U.cover = ce, b = "", Se();
      }, `cover-${ce}`);
      be.setAttribute("aria-pressed", String(U.cover === ce)), be.setAttribute("aria-label", U.tracks.includes(ce) ? `Cover: the artwork of song #${ce}` : `Cover: image #${ce}`), be.append(Ne(ce), ae("small", "", `#${ce}`)), Z.append(be);
    }
    const C = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : k.length ? "Covers must be held by this player or a wallet under it." : "Choose a song first. Covers must be held by this player or a wallet under it.";
    _.append(P("Cover", C, Z)), oe(3, "Format and copies"), _.append(P("Format", "CD and vinyl are separate editions, each numbered on its own.", ge("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const q = V("size", 5);
    q.inputMode = "numeric", _.append(P("Copies", `1 to ${Lf.toLocaleString()}. Each copy is numbered. Fixed for good.`, q));
    const te = ae("div", "mst-inline"), fe = ae("label", "mst-check"), Ae = ae("input");
    if (Ae.type = "checkbox", Ae.checked = U.free, Ae.dataset.k = "d-free", Ae.onchange = () => {
      U.free = Ae.checked, Se();
    }, fe.append(Ae, document.createTextNode(" Free")), !U.free) {
      const ce = V("price", 12, "1");
      ce.inputMode = "decimal", te.append(ce, ae("span", "mst-unit", "STX"));
    }
    if (te.append(fe), oe(4, "Price"), _.append(P("Price each", `Free, or 0.1 to 1,000 STX, ${U.tracks.some((ce) => I(ce)) ? "split by song between the wallets that hold them" : "paid straight to this player"}. You can change it later. A free release still has numbered copies on the shelves.`, te)), Y && !U.free) {
      const ce = ae("div", "mst-f"), be = ae("label", "mst-check"), Ie = ae("input");
      if (Ie.type = "checkbox", Ie.checked = U.withPlays, Ie.dataset.k = "d-withPlays", Ie.onchange = () => {
        U.withPlays = Ie.checked, Se();
      }, be.append(Ie, document.createTextNode(" Include plays with each copy")), ce.append(be), U.withPlays) {
        const ht = ae("div", "mst-inline"), et = V("plays", 12, "0.1");
        et.inputMode = "decimal", ht.append(et, ae("span", "mst-unit", "STX of each price")), ce.append(ht, ae("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Mf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else ce.append(ae("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      _.append(ce);
    }
    oe(5, "About it");
    const ue = ae("details", "mst-more");
    ue.dataset.k = "d-more", ue.append(
      ae("summary", "", "Notes (optional)"),
      P("Genre", "", V("genre", Ni.genre, "e.g. Chiptune")),
      P("About it", "", V("description", Ni.description, "A few words for the shop", !0)),
      P("Credits", "", V("credits", Ni.credits, "Who made it", !0))
    ), (U.genre || U.description || U.credits) && (ue.open = !0), _.append(ue);
    const ke = ae("details", "mst-more");
    ke.dataset.k = "d-words";
    const Pe = V("liner", Ni.liner, U.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    Pe.rows = 6, ke.append(
      ae("summary", "", "Words on the record (optional)"),
      P("Liner notes", `Up to ${Ni.liner.toLocaleString()} characters. Paragraphs are kept.`, Pe)
    );
    for (const ce of U.tracks) {
      const be = ae("textarea", "mst-in");
      be.maxLength = Cf, be.rows = 2, be.value = U.songNotes[ce] ?? "", be.dataset.k = `d-sn-${ce}`, be.placeholder = "Its story, or a line of its words", be.oninput = () => {
        U.songNotes[ce] = be.value;
      }, ke.append(P(`${U.tracks.indexOf(ce) + 1}. ${((Ee = r == null ? void 0 : r.find((Ie) => Ie.id === ce)) == null ? void 0 : Ee.title) ?? `#${ce}`}`, "", be));
    }
    U.tracks.length || ke.append(ae("small", "mst-hint", "Choose songs above to add a note to each.")), ke.append(ae("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (U.liner || Object.values(U.songNotes).some((ce) => ce.trim())) && (ke.open = !0), _.append(ke);
    const pe = ae("label", "mst-check"), Le = ae("input");
    Le.type = "checkbox", Le.checked = U.human, Le.dataset.k = "d-human", Le.onchange = () => {
      U.human = Le.checked;
    }, pe.append(Le, document.createTextNode(" This music is human made")), _.append(P("Human made", `${Tf[Nf]} Signed with the edition, shown in the shop, and fixed for good.`, pe));
    const ot = ae("label", "mst-check"), yt = ae("input");
    yt.type = "checkbox", yt.checked = U.inShop, yt.dataset.k = "d-shop", yt.onchange = () => {
      U.inShop = yt.checked;
    }, ot.append(yt, document.createTextNode(" List it in the Xtrata record shop")), oe(6, "In the shop"), _.append(ot, P("Start", "", ge("start", [["on-sale", "On sale now"], ["paused", "Paused"]])));
    const $ = ae("div", "mst-acts"), G = an("mst-go", "Review release", () => void Je(), "check");
    return G.disabled = !!Q, $.append(G, an("mst-ghost", "Cancel", () => {
      var ce;
      (ce = t.audition) == null || ce.stop(), O = "closed", b = "", Se();
    })), _.append($), _;
  }
  function xt() {
    const _ = t.audition && O === "form" ? (r ?? []).map((ke) => t.audition.state(ke.id)[0]).join("") : "", oe = JSON.stringify([ne, n, !!r, i, a, g, _]);
    if (oe === re && e.childElementCount) return;
    re = oe;
    const Z = document.activeElement, k = Z && e.contains(Z) ? Z.dataset.k : void 0, C = Z instanceof HTMLInputElement || Z instanceof HTMLTextAreaElement ? [Z.selectionStart, Z.selectionEnd] : null, q = [...e.querySelectorAll("details[data-k]")].filter((ke) => ke.open).map((ke) => ke.dataset.k), te = [...e.querySelectorAll("details[data-k]")].filter((ke) => !ke.open).map((ke) => ke.dataset.k), fe = new Map([...e.querySelectorAll("[data-scroll]")].map((ke) => [ke.dataset.scroll, ke.scrollTop])), Ae = window.scrollY, ue = [];
    if (Q && ue.push(ae("p", "mst-work", Q)), b && ue.push(ae("p", "mst-warn", b)), W && !Q && ue.push(ae("p", "mst-ok", W)), O !== "closed")
      ue.unshift(ae("h3", "mst-h", "Release music")), ue.push(r != null && r.length ? Mt() : gt());
    else {
      ue.unshift(ae("h3", "mst-h", "My releases"));
      {
        const pe = an("mst-go mst-new", "♫ Release music", () => ft(), "new");
        t.signEdition || (pe.disabled = !0), ue.push(pe);
      }
      const ke = (s ?? []).filter((pe) => pe.edition), Pe = (s ?? []).filter((pe) => !pe.edition);
      if (a && !s) ue.push(ae("p", "mst-warn", "Your releases could not be read just now."));
      else if (ke.length) {
        const pe = ae("ol", "mst-eds");
        for (const Le of ke) pe.append(A(Le));
        ue.push(pe);
      } else s && ue.push(ae("p", "mst-mute", "None yet. Release a single, EP or album: numbered copies on CD or vinyl, free or with a price, in the Xtrata record shop."));
      if (Pe.length) {
        const pe = ae("ol", "mst-rels");
        for (const Le of Pe) pe.append(de(Le));
        ue.push(ae("h3", "mst-h", "Earlier releases"), pe);
      }
      if (i && !r) {
        const pe = ae("p", "mst-warn", "Your masters could not be read just now. ");
        pe.append(an("mst-again", "Try again", M)), ue.push(pe);
      } else if (r && !r.length)
        w.length && ue.push(ae("p", "mst-warn", `Songs in ${w.map(x).join(", ")} could not be read just now.`)), ue.push(ae("p", "mst-mute", "No songs under this player right now. Release music shows how to add the wallet that holds them."));
      else if (r) {
        w.length && ue.push(ae("p", "mst-warn", `Songs in ${w.map(x).join(", ")} could not be read just now.`)), ue.push(
          ae("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`),
          ae("p", "mst-lead", "The songs you hold the master of. Every play of them, by anyone on Xtrata, pays the wallet that holds it.")
        );
        for (const pe of Xe()) {
          const Le = ae("details", "mst-grp");
          Le.dataset.k = `mg-${pe.wallet}`;
          const ot = ae("summary", "mst-grph");
          ot.append(ae("b", "", at(pe.wallet)), ae("span", "", ` · ${bo(pe.songs.length, "song")}`));
          const yt = ae("ol", "mst-songs");
          for (const $ of pe.songs) yt.append(he($));
          Le.append(ot, yt), ue.push(Le);
        }
      }
    }
    e.replaceChildren(...ue);
    for (const ke of q) {
      const Pe = e.querySelector(`details[data-k="${ke}"]`);
      Pe && (Pe.open = !0);
    }
    for (const ke of te) {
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
    const _ = ae("div", "mst-none");
    if (i && !r) {
      const oe = ae("p", "mst-warn", "Your songs could not be read just now. ");
      return oe.append(an("mst-again", "Try again", M)), _.append(oe), _;
    }
    return r ? (w.length && _.append(ae("p", "mst-warn", `Songs in ${w.map(x).join(", ")} could not be read just now.`)), _.append(
      ae("p", "mst-lead", "No songs under this player yet. A song is released from the wallet that holds it, in Xverse or Leather."),
      ae("p", "mst-mute", "Add that wallet under your player first. It stays yours and nothing moves: its songs then show here, ready to release.")
    ), t.addWallet && _.append(an("mst-go", "＋ Add the wallet with your songs", () => t.addWallet(), "add-wallet")), _) : (_.append(ae("p", "mst-work", "Looking for your songs…")), _);
  }
  function ft() {
    O = "form", W = "", b = "", se = null, n && (o === null || d) && N(n).then((_) => {
      o = _, d = !1;
    }, () => {
      d = !0;
    }).finally(Se), Se();
  }
  function rn(_) {
    var oe;
    _ === "new" ? O === "closed" && ft() : O !== "review" && ((oe = t.audition) == null || oe.stop(), O = "closed", Se());
  }
  function nt(_) {
    if (_ !== n && (n = _, r = null, s = null, o = null, i = a = d = !1, H = -1 / 0, O = "closed", U = _f(), se = null, E = null, W = b = "", ne++, e.replaceChildren()), !_) {
      Ce(!1, !1);
      return;
    }
    !L && !Q && (t.now() - H > u_ || v(_).join(",") !== g) && rt(_), Ce(!0, !!(r != null && r.length) || !!(s != null && s.length)), (r != null && r.length || s != null && s.length || O !== "closed") && xt();
  }
  return { render: nt, open: rn, releasing: () => O !== "closed" };
}
const p_ = [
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
function g_(e) {
  for (const [t, n] of p_) if (n.test(e)) return t;
  return null;
}
const z2 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), V2 = (e) => /Android/.test(e);
function y_(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : z2(t) ? "x-safari-" + n.href : V2(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const m_ = (e) => z2(e) ? "Safari" : V2(e) ? "Chrome" : "your browser", Ma = "Xtrata Music player", w_ = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function mw(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: Ma, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((u) => !!u))];
  for (const u of s) {
    const d = e.standIn === u && w_.has(e.step);
    r.push({
      action: "linked",
      main: u,
      label: `${Ma} · ${t(u)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(u)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: Ma, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: Ma, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: Ma, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: Ma, detail: "Open on this device." });
    }
  return r;
}
const Pf = "xtrata.radio.novice", X2 = "xtrata.radio.novice.previewed.v1", ww = 6 * 6e4;
function b_(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Pf, r), n = r;
    else {
      if (r === "0")
        return t.set(Pf, null), { on: !1, preview: !1 };
      n = t.get(Pf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const S_ = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, bw = (e) => S_.test(e ?? ""), x_ = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, v_ = {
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
}, k_ = (e, t) => v_[e] ?? t;
function A_(e, t) {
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
const E_ = "Make your player once, with Face ID or your fingerprint, and the music starts.", $_ = "Checking your player…", Kh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function G2(e) {
  try {
    const t = JSON.parse(e.get(X2) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function I_(e, t) {
  const n = G2(e).filter((r) => r !== t);
  n.push(t), e.set(X2, JSON.stringify(n.slice(-50)));
}
function Hf(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Kh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Kh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > ww ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > ww ? { ...e, phase: "done" } : e;
  }
}
const su = (e) => e.phase === "open" || e.phase === "playing";
function L_(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const C_ = [100, 250, 500, 1e3], T_ = (e, t = uo) => BigInt(e) * Gn(t);
function N_(e, t = uo, n = 0n) {
  const r = ds - e - n;
  return r > 0n ? Number(r / Gn(t)) : 0;
}
function B_(e, t = uo, n = 0n) {
  const r = e === void 0 ? 0 : N_(e, t, n);
  return C_.map((s) => ({ plays: s, stx: T_(s, t), fits: e !== void 0 && s <= r }));
}
const __ = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, M_ = (e) => __[e.unit](e.amount), Ln = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, mu = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function P_(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${mu(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${mu(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${mu(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function H_(e) {
  let t = null, n = 0, r = "stx";
  const s = (i) => {
    var u;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const a = i.filter((d) => d.fits);
    n = ((u = a.find((d) => {
      var f;
      return d.plays === ((f = i[1]) == null ? void 0 : f.plays);
    }) ?? a.at(-1)) == null ? void 0 : u.plays) ?? 0;
  };
  function o() {
    var w;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const a = B_(i.balance, i.fee, i.incoming);
    s(a);
    const u = L_(i.switches);
    (w = u.find((v) => v.id === r)) != null && w.on || (r = "stx");
    const d = [], f = Ln("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(Ln("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${mu(i.playsLeft, "play", "plays")} left.`));
    const l = P_(i.done);
    if (l && d.push(Ln("p", "ppp-restock__done", l)), i.arriving)
      d.push(Ln("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(Ln("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((v) => v.fits))
      d.push(Ln("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = Ln("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const j of a) {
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
      const I = a.find((j) => j.plays === n);
      if (I && r === "stx") {
        const j = Ln("div", "ppp-restock__pay"), H = M_({ unit: "microSTX", amount: I.stx }), L = Ln("p", "ppp-restock__amount");
        L.append("Send ", Ln("b", "", H), " to your player:"), j.append(L, Ln("p", "ppp-addr-full ppp-restock__addr", i.address));
        const D = Ln("div", "ppp-restock__row");
        D.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => io(I.stx), "")), j.append(D), j.append(Ln("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(j);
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
const ko = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), O_ = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function U_(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: O_(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function D_(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = ko(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function F_(e, t, n = "", r = 60) {
  const s = ko(t).split(/\s+/).filter(Boolean), o = ko(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const u = ko(a.artist), d = ko(a.title), f = String(a.id);
    if (o && u !== o) continue;
    let l = 0, g = !0;
    for (const w of s) {
      const v = w.replace(/^#/, "");
      if (d.includes(w)) l += d.startsWith(w) ? 0 : 1;
      else if (/^\d+$/.test(v) && f === v) l += 0;
      else if (u.includes(w)) l += 2;
      else if (/^\d+$/.test(v) && f.startsWith(v)) l += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: a, rank: l });
  }
  return i.sort((a, u) => a.rank - u.rank || a.s.id - u.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const Rr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Sw = 12, j_ = 14, xw = (e) => [...e.trim()].length <= j_;
function R_(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = Rr("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const u = Rr("div", "hint"), d = Rr("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), f = Rr("ol", "likesList find-list");
  u.setAttribute("role", "status");
  const l = Rr("div", "likesTools");
  l.append(a), t.artistsMount ? (e.replaceChildren(l, u, f), t.artistsMount.replaceChildren(d)) : e.replaceChildren(l, u, d, f), a.oninput = () => {
    s = a.value, w();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", w(), t.load().then((v) => {
      n = v, r = "ready", w();
    }, () => {
      r = "failed", w();
    }));
  }
  function w() {
    const v = t.locked();
    if (a.disabled = v, v) {
      if (u.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const D = Rr("button", "find-back", "Back to My player");
        D.type = "button", D.onclick = () => t.leaveAlbum(), u.append(" ", D);
      }
      d.replaceChildren(), f.replaceChildren();
      return;
    }
    if (r === "idle") {
      u.textContent = "";
      return;
    }
    if (r === "loading") {
      u.textContent = "Loading the catalogue…";
      return;
    }
    if (r === "failed" || !n) {
      u.textContent = "The catalogue is unavailable right now. ";
      const D = Rr("button", "", "Try again");
      D.type = "button", D.onclick = () => {
        r = "idle", g();
      }, u.append(D), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const x = D_(n), I = (D, O, U, se = "", Q = "") => {
      const W = Rr("button", "find-chip" + (Q ? " " + Q : "") + (O ? " is-on" : ""), D);
      return W.type = "button", W.setAttribute("aria-pressed", String(O)), se && (W.title = se), W.onclick = U, W;
    }, j = (D, O, U = "") => I(O, ko(D.name) === ko(o), () => {
      var se;
      o = ko(D.name) === ko(o) ? "" : D.name, w(), o && t.artistsMount && ((se = e.scrollIntoView) == null || se.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${D.name}’s ${D.songs === 1 ? "song" : `${D.songs} songs`}`, U);
    if (t.grid) {
      const D = x.filter((se) => xw(se.name)), O = x.filter((se) => !xw(se.name)), U = i ? O : O.filter((se) => ko(se.name) === ko(o));
      d.replaceChildren(
        ...D.map((se) => j(se, se.name)),
        ...O.length ? [I(i ? "Fewer artists" : `${O.length} more ${O.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, w();
        }, "", "find-more")] : [],
        ...U.map((se) => j(se, `${se.name} · ${se.songs}`, "find-chip--long"))
      );
    } else {
      const D = i ? x : x.slice(0, Sw);
      d.replaceChildren(
        ...D.map((O) => j(O, `${O.name} · ${O.songs}`)),
        ...x.length > Sw ? [I(i ? "Fewer artists" : `All ${x.length} artists`, !1, () => {
          i = !i, w();
        })] : []
      );
    }
    const H = F_(n, s, o), L = t.current();
    f.replaceChildren(...H.songs.map((D) => {
      var se, Q;
      const O = Rr("li", "lrow" + (D.id === L ? " now" : "")), U = Rr("button", "lt", D.title);
      if (U.type = "button", U.title = `Play “${D.title}”${D.artist ? ` by ${D.artist}` : ""}`, U.onclick = () => t.play(D.id), (se = t.explicit) != null && se.call(t, D.id)) {
        const W = Rr("span", "exp", "E");
        W.title = "Explicit lyrics: only plays when you choose it", U.append(" ", W);
      }
      if ((Q = t.liked) != null && Q.call(t, D.id)) {
        const W = Rr("span", "find-liked", "♥");
        W.title = "You like this song", W.setAttribute("role", "img"), W.setAttribute("aria-label", "Liked"), O.append(U, W);
      } else O.append(U);
      return O.append(Rr("span", "find-by", `${D.artist ? D.artist + " · " : ""}#${D.id}`)), O;
    })), u.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${x.length.toLocaleString()} artists. Search, or pick an artist.` : H.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : H.total > H.songs.length ? `Showing ${H.songs.length} of ${H.total.toLocaleString()}. Type more to narrow it down.` : `${H.total} ${H.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: w };
}
function z_(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const vw = (e, t, n) => u0(d0(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), V_ = 317, X_ = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, G_ = 15 * 6e4, q_ = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Of(e, t) {
  return e.standalone ? null : t ? "prompt" : q_(e) ? "ios" : null;
}
const ja = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function K_(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function Y_(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const zr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, W_ = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function J_(e, t, n = "safari") {
  const r = Y_(n), s = zr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", ja.title);
  const o = zr("div", "a2hs-card"), i = zr("div", "a2hs-head"), a = zr("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const u = zr("div");
  u.append(zr("h2", "", ja.title), zr("p", "", ja.body)), i.append(a, u);
  const d = zr("ol", "a2hs-steps");
  r.steps.forEach((g, w) => {
    const v = zr("li");
    v.append(zr("i", "", String(w + 1)), zr("span", "", g)), d.append(v);
  });
  const f = zr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(W_(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const l = zr("button", "a2hs-close", ja.close);
  return l.type = "button", l.onclick = t, o.append(i, d, l), s.append(o, f), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function Z_(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Of(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", ja.label), e.button.title = ja.label, e.button.onclick = () => {
    var a;
    const i = Of(e.env(), !!t);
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
    i === "ios" && !n && (n = J_(e.icon, s, K_(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Of(e.env(), !!t) };
}
const kw = document.getElementById("ppp");
kw && Q_(kw);
function Q_(e) {
  var N0, B0;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = Cx(), s = (c) => e.querySelector(c), o = s(".ppp-frame"), i = /in the listening wallet|One more passkey check|backup words in the box/;
  let a = "";
  function u(c) {
    o.getClientRects().length || window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), requestAnimationFrame(() => {
      const h = o.getBoundingClientRect(), m = h.height > 0 && h.top >= 0 && h.bottom <= (window.innerHeight || document.documentElement.clientHeight);
      (c || !m) && o.scrollIntoView({ behavior: "smooth", block: "center" }), o.classList.remove("ppp-flash"), o.offsetWidth, o.classList.add("ppp-flash");
    });
  }
  let d = null;
  const f = async (c, h) => {
    const m = await fetch(c, { cache: "no-store", ...h, signal: AbortSignal.timeout(15e3) }), p = await m.json().catch(() => ({}));
    if (!m.ok) throw new Error((p == null ? void 0 : p.error) || `Request failed (${m.status}).`);
    return p;
  }, l = vT({
    now: Date.now,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    config: (c) => f("/radio/listening-wallet/config?main=" + encodeURIComponent(c || "")),
    links: async (c) => (await f("/radio/listening-wallet/link?main=" + encodeURIComponent(c))).links ?? [],
    mainOf: async (c) => {
      var m;
      const h = (await f("/radio/listening-wallet/link?listening=" + encodeURIComponent(c))).links;
      return ((m = h == null ? void 0 : h.find((p) => p.listening === c)) == null ? void 0 : m.main) ?? null;
    },
    saveLink: async (c) => {
      await f("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c) });
    },
    bridge: async (c) => {
      d = document.createElement("iframe"), d.title = "Xtrata listening wallet", d.setAttribute("allow", `publickey-credentials-get ${c}; publickey-credentials-create ${c}`), d.referrerPolicy = "no-referrer";
      const h = new Promise((me, Oe) => {
        d.addEventListener("load", () => me(), { once: !0 }), setTimeout(() => Oe(new Error("The listening wallet did not load.")), 15e3);
      });
      d.src = c + "/", o.replaceChildren(d), await h;
      const m = new Sx({ walletOrigin: c, frame: d, timeoutMs: 30 * 6e4 }), p = /* @__PURE__ */ new Set([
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
      ]), K = (me, Oe) => p.has(me) ? m.request(me, Oe) : Promise.race([
        m.request(me, Oe),
        new Promise((Ue, pt) => setTimeout(() => pt(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await K("listening.status"), { request: K };
    },
    chain: {
      verify: oT,
      balance: iT,
      account: sT,
      owner: aT,
      broadcast: cT,
      transaction: lT,
      confirmedNonce: async (c) => {
        const h = await hi(`/v2/accounts/${c}?proof=0`);
        if (!Number.isSafeInteger(h == null ? void 0 : h.nonce) || h.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(h.nonce);
      }
    },
    signWithMain: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    deposit: (c, h, m) => new Promise((p, K) => lm({
      recipient: h,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: c,
      network: new iu(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (me) => p(me.txId || ""),
      onCancel: () => K(new Error("Deposit cancelled. Nothing was sent.")),
      onError: K
    })),
    validate: uT,
    tabLock: (c) => new Promise((h) => {
      const m = navigator.locks;
      if (!(m != null && m.request)) {
        h(!0);
        return;
      }
      m.request("xtrata-ppp:" + c, { ifAvailable: !0 }, async (p) => {
        h(!!p), p && await new Promise(() => {
        });
      });
    }),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    changed: () => Lt(l.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (c) => {
      var h, m;
      return H.funder(c, () => hT(c, hi), !!((m = (h = l.snapshot().gate) == null ? void 0 : h.gifts) != null && m.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (c) => {
        var h;
        return $T((h = await f("/radio/listening-wallet/backup?player=" + encodeURIComponent(c))) == null ? void 0 : h.backup);
      },
      save: async (c) => {
        await f("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c) });
      }
    },
    giftInfo: async (c) => {
      const h = await f("/radio/gift/for?wallet=" + encodeURIComponent(c)), m = h == null ? void 0 : h.gift;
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
    awardStatus: async (c) => {
      const h = await f("/radio/awards/status?address=" + encodeURIComponent(c));
      if (typeof (h == null ? void 0 : h.state) != "string") throw new Error("Unreadable award status.");
      return h;
    },
    awardName: async (c) => {
      const h = await f("/radio/awards/name?address=" + encodeURIComponent(c));
      if ((h == null ? void 0 : h.name) !== null && typeof (h == null ? void 0 : h.name) != "string") throw new Error("Unreadable name.");
      return h.name;
    },
    awardNote: async (c, h) => {
      const m = await f("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: c, name: h }) });
      if (typeof (m == null ? void 0 : m.record) != "string" || typeof (m == null ? void 0 : m.signature) != "string" || !Number.isSafeInteger(m == null ? void 0 : m.cls) || !Number.isSafeInteger(m == null ? void 0 : m.number) || !Number.isSafeInteger(m == null ? void 0 : m.plays)) throw new Error("Unreadable award note.");
      return { cls: m.cls, number: m.number, plays: m.plays, record: m.record, signature: m.signature, name: typeof m.name == "string" ? m.name : null };
    },
    history: (c, h) => yT(c, (m) => hi(m), h),
    likesChanged: () => {
      var c, h;
      (h = (c = window.XtrataRadio) == null ? void 0 : c.refreshLikes) == null || h.call(c);
    },
    likeState: async (c, h) => {
      const m = await f("/radio/chain-likes?" + new URLSearchParams({ wallet: c, ids: String(h) })), p = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((K) => (K == null ? void 0 : K.id) === h) : null;
      if (!p || typeof p.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: p.liked, by: Array.isArray(p.by) ? p.by.filter((K) => typeof K == "string") : p.liked ? [c] : [] };
    },
    likeSent: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: c, liked: h } })),
    nameOf: (c) => _o(c) ?? void 0,
    likeConfirmed: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: c, liked: h } })),
    likeFailed: (c) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: c } }))
  }), g = (c, h, m, p, K, me) => new Promise((Oe, Ue) => lm({
    recipient: p,
    amount: K.toString(),
    memo: me,
    stxAddress: m,
    network: new iu(),
    appDetails: { name: c, icon: "/favicon.svg" },
    onFinish: (pt) => Oe(pt.txId || ""),
    onCancel: () => Ue(new Error(h)),
    onError: Ue
  })), w = (c, h) => new Promise((m, p) => {
    var Ue, pt;
    const K = ((Ue = h.shares) == null ? void 0 : Ue.contract) ?? ((pt = h.split) == null ? void 0 : pt.contract);
    if (!K) {
      p(new Error("That order is paid in one go to the artist."));
      return;
    }
    const [me, Oe] = K.split(".");
    uC({
      contractAddress: me,
      contractName: Oe,
      functionName: "send-many",
      // Paid per song: every holder's part, then the plays; plays included: the artist, then the plays.
      functionArgs: h.shares ? KC(h.shares, h.memo) : YC({ ...h.split, memo: h.memo }),
      postConditionMode: wi.Deny,
      postConditions: [_L(c, rc.Equal, BigInt(h.amount))],
      network: new iu(),
      stxAddress: c,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (tn) => m(tn.txId || ""),
      onCancel: () => p(new Error("Payment cancelled. Nothing was sent.")),
      onError: p
    });
  }), v = (c) => H.incomingStarter() && c.canAnother && c.hadGift === !1 && !c.main && c.listening && !c.createdHere && !c.brandNew && ["locked", "ready", "fund", "over", "link"].includes(c.step) && !c.busy ? () => void l.create({ quick: !0, another: !0 }) : null, x = (c) => v(c) && c.canForget ? () => {
    I.start(c), Lt(l.snapshot());
  } : null, I = HB({
    json: f,
    unlock: () => void l.unlock(),
    returnAll: () => void l.returnFunds("all"),
    forget: () => l.forget(),
    backup: () => void l.backup(),
    keepBoth: (c) => v(c),
    who: (c) => kt(c),
    changed: () => Lt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    dust: (c) => {
      var h;
      return BigInt(((h = c.gate) == null ? void 0 : h.limits.returnFee) ?? "3000");
    }
  }), j = () => ({ quick: !!H.incomingStarter(), ...I.claiming() ? { another: !0 } : {} }), H = eB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    pay: (c, h, m, p) => g("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", c, h, m, p),
    sign: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    giftSent: (c, h) => l.giftSent(c, h),
    claiming: (c) => l.giftClaiming(c),
    batchDays: () => {
      var c, h;
      return (h = (c = l.snapshot().gate) == null ? void 0 : c.gifts) == null ? void 0 : h.batchDays;
    },
    claimNew: (c) => v(c),
    replaceOld: (c) => x(c),
    album: { bind: (c) => l.bindAlbum(c), arrived: async (c, h, m, p) => {
      W.invalidate(), await l.albumArriving(c, h, m, p);
    } },
    who: (c) => kt(c),
    changed: () => Lt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: Date.now
  }), L = (c) => {
    Promise.resolve(l.openAlbum(c)).then(() => {
      if (!ul()) return;
      const h = l.snapshot();
      window.dispatchEvent(new CustomEvent(h.slot === c && !h.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let D;
  const O = (c) => {
    c !== D && (D = c, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: c } })));
  }, U = CB({
    changed: () => Lt(l.snapshot()),
    quiet: () => {
      var h;
      const c = window.XtrataRadio;
      try {
        (h = c == null ? void 0 : c.getState) != null && h.call(c).playing && c.playPause();
      } catch {
      }
    }
  }), se = document.getElementById("mastersBox"), Q = se ? h_(se, {
    json: f,
    now: Date.now,
    changed: () => Lt(l.snapshot()),
    signEdition: (c, h, m) => l.signEdition(c, h, m),
    signStatement: (c, h, m) => l.signEditionStatement(c, h, m),
    show: (c) => window.dispatchEvent(new CustomEvent(c === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    // The wallets under this player (umbrella.ts, made further down: before then, not known yet).
    others: () => {
      try {
        return N.otherWallets();
      } catch {
        return null;
      }
    },
    who: (c) => {
      try {
        return kt(c);
      } catch {
        return `${c.slice(0, 6)}…${c.slice(-4)}`;
      }
    },
    audition: U,
    // Release music with no songs under the player: Your wallets' walk, with a way back to Release music once the wallet is in.
    addWallet: () => {
      try {
        N.addWallet({ label: "Back to Release music", go: () => {
          window.dispatchEvent(new CustomEvent("xtrata:radio-release", { detail: { mode: "new" } })), window.dispatchEvent(new CustomEvent("xtrata:radio-masters-open"));
        } });
      } catch {
        return;
      }
      const c = e.querySelector(".ppp-umbrella");
      c && (c.open = !0), window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), Lt(l.snapshot()), requestAnimationFrame(() => c == null ? void 0 : c.scrollIntoView({ block: "start", behavior: "smooth" }));
    },
    play: (c) => {
      var h, m;
      (m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null;
  window.addEventListener("xtrata:radio-release", (c) => {
    var h;
    return Q == null ? void 0 : Q.open(((h = c.detail) == null ? void 0 : h.mode) === "list" ? "list" : "new");
  });
  {
    const c = document.getElementById("youRel"), h = e.querySelector(".ppp-paid");
    c && h && h.before(c);
  }
  const W = uB({
    json: f,
    open: L,
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => Lt(l.snapshot()),
    archived: (c) => Ce.isArchived(c)
  }), b = {
    get: (c) => {
      try {
        return localStorage.getItem(c);
      } catch {
        return null;
      }
    },
    set: (c, h) => {
      try {
        h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
      } catch {
      }
    }
  }, E = b_(location.search, b);
  E.on && (document.documentElement.dataset.novice = E.preview ? "preview" : "1");
  const Y = (c) => E.on && c.solo, R = E.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), ne = R ? document.getElementById("album") : null, re = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (c) => void l.topUpAlbum(c),
    openPlayer: () => void l.openAlbum(0)
  }, Se = ne ? Qm(ne, re) : null, Ce = PB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    sign: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    signShelf: (c, h) => l.signShelf(c, h),
    pay: (c, h, m, p) => g("Xtrata Music · album", "Payment cancelled. Nothing was sent.", c, h, m, p),
    paySplit: w,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => l.canPayFromPlayer(),
      balance: () => l.ownBalance(),
      fee: (c) => l.purchaseFee(c),
      pay: async (c, h) => {
        const m = document.documentElement.getAttribute("data-tab") === "shop";
        m && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await l.payFromPlayer(c, h);
        } finally {
          m && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (c) => {
      var h;
      return Number((h = await f("/radio/gift/slots?root=" + encodeURIComponent(c))) == null ? void 0 : h.next);
    }, bind: (c) => l.bindAlbum(c) },
    albumArrived: () => {
      W.invalidate(), Lt(l.snapshot());
    },
    copies: (c, h) => {
      var m;
      return H.copies(c, h, ((m = l.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    open: (c) => J(c, !0),
    who: (c) => kt(c),
    art: { song: (c, h) => h && vo(String(c)) || Kl(String(c)), cover: (c) => Pa(c) },
    audition: U,
    changed: () => Lt(l.snapshot()),
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), rt = UB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    record: () => {
      const c = l.snapshot().award;
      return (c == null ? void 0 : c.state) === "claimed" && c.holds === !0 && !c.sendTx && Number.isSafeInteger(c.inscription) ? c.inscription : null;
    },
    copies: () => Ce.all().filter((c) => Number.isSafeInteger(c.copy) && !!c.edition).map((c) => {
      var h, m;
      return { id: c.id, title: c.title, copy: c.copy, plays: !!((m = (h = c.edition) == null ? void 0 : h.terms) != null && m.plays) && c.edition.terms.plays !== "0" };
    }),
    sendInscription: (c, h) => l.sendInscription(c, h),
    sent: () => l.sentInscriptions(),
    signGive: (c, h, m) => l.signGive(c, h, m),
    gave: (c, h) => Ce.gave(c, h),
    returnTo: () => {
      const c = l.snapshot();
      return c.returnToKind === "chosen" ? c.returnTo : void 0;
    },
    linked: () => l.snapshot().linked,
    setReturnTo: (c) => l.setReturnAddress(c),
    busy: () => !!l.snapshot().busy,
    changed: () => Lt(l.snapshot()),
    explorer: (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`,
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    }
  }), N = VB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, m = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: m, canSign: m && l.canListener() };
    },
    hasStacksWallet: () => Am(),
    signWallet: (c, h) => Rl({ ...h, network: "mainnet", stxAddress: c }),
    signListener: (c, h, m, p) => l.signListener(c, h, m, p),
    readOwn: () => l.listenerRead(),
    resolveName: async (c) => {
      var h;
      return ((h = await HN({ name: c, network: "mainnet" })) == null ? void 0 : h.address) ?? null;
    },
    showBox: () => u(!0),
    nameOf: (c) => _o(c) ?? void 0,
    who: (c) => kt(c),
    busy: () => !!l.snapshot().busy,
    changed: () => Lt(l.snapshot()),
    now: () => Date.now()
  }), M = ne ? MB(ne) : null, le = "xtrata.radio.award.later.v1";
  let _e = "ready", Be = !1, Je = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(le) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), qt = !1;
  const Qe = "xtrata.radio.tier.v1";
  let ve = (() => {
    const c = b.get(Qe);
    return ql(c) ? Ri(c) : null;
  })();
  const Ne = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function he(c) {
    var K;
    if (c.listening && c.slot === 0 && ["fund", "ready", "over"].includes(c.step) && !(c.gift && c.gift.drop === void 0)) {
      let me = null;
      try {
        me = c.gift && !c.gift.player && c.gift.drop === "players" ? qN(BigInt(c.gift.amount)) : null;
      } catch {
        me = null;
      }
      ((K = c.award) == null ? void 0 : K.state) === "claimed" && c.award.holds === !1 && (me = null), ((me == null ? void 0 : me.id) ?? null) !== ((ve == null ? void 0 : ve.id) ?? null) && (ve = me, b.set(Qe, me ? me.id : null));
    }
    const h = document.documentElement;
    ve ? h.dataset.tier = ve.id : delete h.dataset.tier;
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
    var c;
    try {
      return !!((c = window.matchMedia) != null && c.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), A = document.getElementById("a2hs");
  A && Z_({
    button: A,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: de })
  });
  let P = E.on ? V_ : null, V = !1, ge = 0, we = "";
  E.on && f("/radio/giveaway/players/intro").then((c) => {
    const h = c && c.song === null ? null : X_(c == null ? void 0 : c.song) ? c.song : P;
    h !== P && !V && (P = h, Lt(l.snapshot()));
  }).catch(() => {
  });
  const Xe = (() => {
    try {
      const c = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(c) && c >= 1 && c <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(c));
      const h = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(h) && h >= 1 ? h : null;
    } catch {
      return null;
    }
  })(), at = (c) => {
    var p, K, me;
    if (!V || P === null) return !1;
    if (Date.now() - ge > G_ || c.step === "ready")
      return c.step !== "ready" && (V = !1), !1;
    const h = (K = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : K.call(p), m = Number((me = h == null ? void 0 : h.nowPlaying) == null ? void 0 : me.tokenId);
    return Date.now() - ge < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== P ? (V = !1, !1) : !0;
  };
  function qe() {
    const c = window.XtrataRadio;
    if (!(P === null || !(c != null && c.playToken))) {
      V = !0, ge = Date.now(), l.holdFirstPlay(), Lt(l.snapshot());
      try {
        c.playToken(P);
      } catch {
        V = !1;
      }
    }
  }
  const $e = () => {
    var p, K;
    if (!V || P === null) return null;
    const c = (K = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : K.call(p), h = c != null && c.nowPlaying && Number(c.nowPlaying.tokenId) === P ? c.nowPlaying : null, m = Ld.get(P);
    return { title: (h == null ? void 0 : h.title) || (m == null ? void 0 : m.title) || "", artist: (h == null ? void 0 : h.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${P}`, playing: !!(c != null && c.playing) };
  }, Ke = E.on && ne ? bB(ne) : null, Fe = Date.now();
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
  }, ft = (c, h) => {
    var me;
    if (!Ke || h || xt) return null;
    if (!c.gate || c.step === "loading" || (It = !0), !It) return Date.now() - Fe < 1e4 ? "checking" : null;
    if (!Y(c) || I.active() && c.step !== "intro") return null;
    if (c.step === "intro" || c.step === "unsupported") return H.incomingStarter() ? "gift" : "new";
    if (c.step === "locked") return "back";
    const p = c.slot === 0 && !((me = c.gift) != null && me.player), K = p && !c.entries.some((Oe) => Oe.kind === "play");
    return c.step === "fund" && K ? c.depositPending ? "arriving" : "empty" : c.step === "ready" && p && (Mt === "landed" || Mt === "arriving" && (K || V)) ? "landed" : c.step === "loading" && Mt !== "checking" ? Mt : null;
  };
  let rn = !1;
  const nt = (() => {
    try {
      return z_(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function _(c, h, m = [], p) {
    if (!Ke) return;
    const K = p !== void 0 ? p : ft(c, h);
    if (Mt = K, delete document.documentElement.dataset.noviceBoot, !K) {
      Ke.render(null, h);
      return;
    }
    const me = [...m];
    K === "arriving" && c.arrival && me.push(Ed(c.arrival)), c.step === "unsupported" ? me.push(F("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : c.error && me.push(F("p", c.error, "ppp-warn"));
    const Oe = K === "gift" ? H.incomingStarter() : null;
    Oe && (P === null || nt) && !rn && c.step === "intro" && !c.busy && !c.armed && !c.error && !es && (rn = !0, l.create({ quick: !0, ...I.claiming() ? { another: !0 } : {} })), Ke.render({
      mode: K,
      status: me,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      canStart: (c.step === "intro" || c.step === "locked") && !es,
      plays: Oe ? Oe.plays : K === "landed" ? c.playsLeft : null,
      from: (Oe == null ? void 0 : Oe.from) ?? null,
      tier: ve,
      mystery: Ne,
      spot: Xe,
      installed: de,
      intro: Oe && P !== null && !nt && c.step === "intro" ? { ready: !0 } : null,
      now: $e(),
      albums: K === "landed" ? Le.map((Ue) => ({ title: Ue.title, by: Ue.subtitle, cover: Pa(Ue.cover), run: () => {
        gt(), J(Ue, !0);
      } })) : [],
      claimNew: K === "back" ? v(c) : null,
      replaceOld: K === "back" ? x(c) : null,
      start: () => {
        Oe && P !== null && !nt && qe(), l.create(j());
      },
      unlock: () => void l.unlock(),
      returning: () => void l.unlock(!0),
      restock: () => k(),
      full: () => {
        var tn, Tt, At;
        const Ue = window.XtrataRadio, pt = K === "landed" && !((Tt = (tn = Ue == null ? void 0 : Ue.getState) == null ? void 0 : tn.call(Ue)) != null && Tt.playing);
        V = !1, gt(), pt && ((At = Ue == null ? void 0 : Ue.playPause) == null || At.call(Ue));
      }
    });
  }
  Ke && setTimeout(() => {
    It || Lt(l.snapshot());
  }, 10100), Zc(() => {
    (Ke != null && Ke.showing() || document.documentElement.dataset.asking || Ce.wantsArt()) && Lt(l.snapshot());
  });
  const Z = H_({
    input: () => {
      var K, me, Oe, Ue;
      const c = l.snapshot();
      if (!["fund", "ready", "over"].includes(c.step)) return null;
      const h = c.slot === 0 ? { address: c.listening, balance: c.balance } : { address: c.root, balance: (K = c.likeFunds) == null ? void 0 : K.balance };
      if (!h.address) return null;
      const m = c.slot === 0 ? c.entries : [], p = m.filter((pt) => pt.kind === "play" && pt.status === "confirmed");
      return {
        playsLeft: h.balance === void 0 ? null : eo(h.balance),
        balance: h.balance,
        incoming: 0n,
        fee: BigInt(((me = c.gate) == null ? void 0 : me.limits.playFee) ?? "300"),
        address: h.address,
        switches: ((Oe = c.gate) == null ? void 0 : Oe.restock) ?? {},
        backedUp: c.backedUp,
        done: p.length ? { plays: p.length, artists: new Set(p.map((pt) => pt.recipient)).size, likes: m.filter((pt) => pt.kind === "like" && pt.status === "confirmed" && pt.liked).length } : null,
        arriving: c.slot === 0 ? c.depositPending : !!((Ue = c.likeFunds) != null && Ue.pending)
      };
    },
    copyButton: (c, h, m, p) => Kr(c, h, m, p, () => {
      Lt(l.snapshot());
    })
  }), k = () => {
    if (!l.snapshot().unproven) {
      Z.open();
      return;
    }
    l.prove().then((c) => {
      c && Z.open();
    });
  }, C = document.getElementById("albumList"), q = C ? Qm(C, re, { list: !0 }) : null, te = "xtrata.radio.album.last.v1", fe = () => {
    try {
      const c = JSON.parse(localStorage.getItem(te) || "null");
      return c && typeof c.root == "string" && Number.isSafeInteger(c.slot) && c.slot > 0 && c.player && Array.isArray(c.player.tracks) ? c : null;
    } catch {
      return null;
    }
  };
  let Ae = "";
  const ue = (c) => {
    const h = JSON.stringify(c);
    if (h !== Ae) {
      Ae = h;
      try {
        localStorage.setItem(te, h);
      } catch {
      }
    }
  };
  let ke = null;
  window.XtrataRadioLikeHandler = (c) => {
    var m;
    if (!c || !Number.isSafeInteger(c.song) || c.song < 0) return !1;
    (m = l.snapshot().likeFunds) != null && m.album && (Rt = !0), ho();
    const h = hr(c.song, { title: c.title, artist: c.artist });
    return l.heart({ song: c.song, title: h.title || void 0, artist: h.artist || void 0, likedBy: Array.isArray(c.likedBy) ? c.likedBy : void 0 });
  };
  let Pe;
  window.XtrataRadioListeningIdentity = () => {
    const c = l.snapshot();
    return c.solo && c.step !== "off" && c.step !== "elsewhere" ? c.listening : void 0;
  };
  const pe = (c) => {
    var m, p;
    const h = window.XtrataRadioListeningIdentity();
    h !== Pe && (Pe = h, (p = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || p.call(m));
  };
  let Le = [], ot = 0, yt = !1, $ = null;
  const G = (c) => {
    var h, m;
    yt || !((m = (h = c.gate) == null ? void 0 : h.gifts) != null && m.enabled) || Date.now() - ot < 6e4 || (ot = Date.now(), f("/radio/gift/featured").then((p) => {
      Le = (Array.isArray(p == null ? void 0 : p.players) ? p.players : []).filter((K) => K && typeof K.id == "string" && typeof K.title == "string" && Array.isArray(K.tracks) && K.tracks.length > 0).slice(0, 6), yt = !0, Le.length && Lt(l.snapshot());
    }).catch(() => {
    }));
  }, ie = (c) => {
    var h;
    return $ && c.slot === 0 && !((h = c.gift) != null && h.player) && ["ready", "fund", "loading"].includes(c.step) ? $ : null;
  }, J = (c, h = !1) => {
    var p, K;
    $ = c, Lt(l.snapshot());
    const m = c && h ? Or(c)[0] : null;
    m && ((K = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || K.call(p, m.id));
  }, ee = /* @__PURE__ */ new Map(), Ee = () => {
    var pt, tn, Tt, At, Nt, tt, Wt, St, _n;
    const c = l.snapshot(), h = [], m = /* @__PURE__ */ new Set(), p = (it) => Or(it).map((Jt) => ({ id: Jt.id, title: Jt.title })), K = (it) => {
      var Yn, os;
      const Jt = (Yn = it == null ? void 0 : it.edition) == null ? void 0 : Yn.content, Mn = typeof ((os = Jt == null ? void 0 : Jt.notes) == null ? void 0 : os.liner) == "string" && Jt.notes.liner ? Jt.notes.liner : "", no = Array.isArray(Jt == null ? void 0 : Jt.songNotes) ? Jt.songNotes.filter((er) => Number.isSafeInteger(er == null ? void 0 : er.id) && typeof (er == null ? void 0 : er.note) == "string") : [];
      return { ...Mn ? { liner: Mn } : {}, ...no.length ? { songNotes: Object.fromEntries(no.map((er) => [er.id, er.note])) } : {} };
    };
    ee.clear();
    const me = c.slot === 0 && !((pt = c.gift) != null && pt.player);
    for (const it of Le)
      m.add(it.id), ee.set(it.id, it), h.push({ key: "f:" + it.id, id: it.id, title: it.title, by: it.subtitle, format: "cd", songs: p(it), removable: !1, archived: Ce.isArchived(it.id), playing: me && ($ == null ? void 0 : $.id) === it.id });
    const Oe = new Set(W.all().map((it) => {
      var Jt;
      return (Jt = it.player) == null ? void 0 : Jt.id;
    }).filter(Boolean)), Ue = new Map(Ce.all().map((it) => [it.id, it]));
    for (const it of Ce.all()) {
      if (m.has(it.id) || Oe.has(it.id)) continue;
      m.add(it.id), ee.set(it.id, it);
      const Jt = (Tt = (tn = it.edition) == null ? void 0 : tn.content) == null ? void 0 : Tt.size;
      h.push({
        key: "r:" + it.id,
        id: it.id,
        title: it.title,
        by: it.subtitle || kt(it.artist),
        format: ((Nt = (At = it.edition) == null ? void 0 : At.content) == null ? void 0 : Nt.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(it),
        ...K(it),
        ...it.copy ? { copy: Jt ? `No. ${it.copy} of ${Jt.toLocaleString()}` : `No. ${it.copy}` } : {},
        removable: !0,
        archived: Ce.isArchived(it.id),
        playing: me && ($ == null ? void 0 : $.id) === it.id
      });
    }
    for (const it of W.all()) {
      const Jt = it.player;
      if (!Jt) continue;
      ee.set("s:" + it.slot, Jt);
      const Mn = Ue.get(Jt.id), no = (Wt = (tt = Mn == null ? void 0 : Mn.edition) == null ? void 0 : tt.content) == null ? void 0 : Wt.size;
      h.push({
        key: "s:" + it.slot,
        id: Jt.id,
        title: Jt.title,
        by: Jt.subtitle,
        format: ((_n = (St = Mn == null ? void 0 : Mn.edition) == null ? void 0 : St.content) == null ? void 0 : _n.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(Jt),
        ...K(Mn),
        ...Mn != null && Mn.copy ? { copy: no ? `No. ${Mn.copy} of ${no.toLocaleString()}` : `No. ${Mn.copy}` } : {},
        removable: !1,
        archived: Ce.isArchived(Jt.id),
        playing: c.slot === it.slot
      });
    }
    return h;
  }, ce = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), be = (c) => {
    var h, m;
    c && ((m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c));
  }, Ie = R2({
    albums: Ee,
    songArt: (c) => vo(String(c)) || Kl(String(c)) || "",
    now: () => {
      var m, p, K;
      const c = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), h = Number((K = c == null ? void 0 : c.nowPlaying) == null ? void 0 : K.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    art: (c) => {
      var p;
      const h = ee.get(c.key.startsWith("s:") ? c.key : c.id), m = h ? (p = Or(h)[0]) == null ? void 0 : p.id : void 0;
      return (h == null ? void 0 : h.cover) != null && Pa(h.cover) || ((h == null ? void 0 : h.cover) != null ? vo(String(h.cover)) : "") || (m ? vo(String(m)) : "");
    },
    play: (c, h) => {
      const m = l.snapshot();
      if (c.key.startsWith("s:")) {
        const me = Number(c.key.slice(2));
        if (m.slot === me) {
          be(h), ce();
          return;
        }
        Promise.resolve(l.openAlbum(me)).then(() => {
          const Oe = l.snapshot();
          if (Oe.slot !== me || Oe.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => be(h), 300), ce();
        });
        return;
      }
      const p = ee.get(c.id);
      if (!p) return;
      const K = () => {
        if (c.playing && !h) {
          ce();
          return;
        }
        J(p, !h), be(h), ce();
      };
      m.slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && K();
      }) : K();
    },
    stop: (c) => {
      c.key.startsWith("s:") ? l.openAlbum(0) : J(null);
    },
    archive: (c, h) => void Ce.putAway(c.id, h),
    remove: (c) => void Ce.removeAlbum(c.id),
    note: () => Ce.note(),
    busy: () => Ce.busy()
  }), ht = document.getElementById("shopBox"), et = () => document.documentElement.getAttribute("data-tab");
  let mt = !1;
  const Bt = ht ? n_({
    json: f,
    who: (c) => kt(c),
    coverArt: (c) => {
      var m;
      const h = (m = Or(c)[0]) == null ? void 0 : m.id;
      return c.cover != null && Pa(c.cover) || (c.cover != null ? vo(String(c.cover)) : "") || (h ? vo(String(h)) : "");
    },
    songArt: (c) => vo(String(c)) || Kl(String(c)) || "",
    now: () => {
      var m, p, K;
      const c = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), h = Number((K = c == null ? void 0 : c.nowPlaying) == null ? void 0 : K.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    playing: (c) => {
      var m;
      const h = l.snapshot();
      return h.slot === 0 && !((m = h.gift) != null && m.player) && ($ == null ? void 0 : $.id) === c.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (c, h) => {
      const m = () => {
        if (!h && ($ == null ? void 0 : $.id) === c.id) {
          ce();
          return;
        }
        J(c, !h), be(h);
      };
      l.snapshot().slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && m();
      }) : m();
    },
    stop: () => J(null),
    buyBox: (c) => Ce.buyBox(c),
    buyState: () => Ce.buyState(),
    owned: (c) => Ce.owned(c),
    changed: () => Lt(l.snapshot()),
    walkUrl: "https://xtrata.xyz/music/shop",
    store: {
      get: (c) => {
        try {
          return localStorage.getItem(c);
        } catch {
          return null;
        }
      },
      set: (c, h) => {
        try {
          h === null ? localStorage.removeItem(c) : localStorage.setItem(c, h);
        } catch {
        }
      }
    }
  }) : null, Ct = () => {
    if (!Bt || !ht) return;
    const c = Bt.render(et() === "shop");
    ht.firstChild !== c && ht.replaceChildren(c), Bt.wants() && et() !== "shop" && !mt && (mt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => Lt(l.snapshot())), Bt && ((N0 = document.querySelector("#browseSeg [data-t=shop]")) == null || N0.removeAttribute("hidden"));
  let dt = Kh(), Kt = null;
  const Sn = (c) => {
    const h = E.preview && !es && c.step === "intro" ? H.incomingAlbum() : null;
    return h ? (dt = Hf(dt, { kind: "offer", album: h.player.id, already: G2(b).includes(h.player.id) }), su(dt) ? h.player : null) : (dt = Hf(dt, { kind: "withdraw" }), null);
  }, hn = (c) => {
    const h = dt.phase;
    dt = Hf(dt, c), dt.phase !== h && (dt.album && (dt.phase === "playing" || dt.phase === "done") && I_(b, dt.album), Lt(l.snapshot()));
  };
  setInterval(() => {
    dt.phase === "playing" && hn({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Co = "", Dr, pa = !1, Nr = !1, ga;
  const To = (c, h) => {
    var it, Jt, Mn, no, Yn, os, er, ct, on, ln;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const p = h.depositPending && c.step === "fund" && ((it = c.giftStop) == null ? void 0 : it.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : c.giftStop, K = Kt, me = at(c), Oe = p ? Y(c) ? k_(p.reason, p.text) : p.text : null, Ue = K || me ? null : Oe ?? (t && (!((Jt = c.gate) != null && Jt.here) || c.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), pt = c.slot === 0 && !((Mn = c.gift) != null && Mn.player) && !c.entries.some((Wn) => Wn.kind === "play"), tn = !!Ke && !xt && Y(c) && (c.step === "intro" || c.step === "unsupported" || c.step === "locked" || c.step === "fund" && pt), Tt = (p == null ? void 0 : p.reason) === "arriving" || (p == null ? void 0 : p.reason) === "tab" || tn, At = !!Ue && !Tt, Nt = At ? null : Ue;
    At !== ga && ((no = m.setSample) == null || no.call(m, At), ga = At), Nt && Nt !== Dr && (m.setGiftStop(Nt), Dr = Nt);
    const tt = c.step === "off" || c.step === "elsewhere" ? null : ((Yn = c.gift) == null ? void 0 : Yn.player) ?? K ?? ie(c) ?? null, Wt = tt ? tt.id + ":" + tt.cover + ":" + tt.tracks.map((Wn) => Wn.id).join(",") : "";
    Wt !== Co && (m.setGiftPlayer(tt ? { id: tt.id, title: tt.title, subtitle: tt.subtitle, tracks: Or(tt).map((Wn) => Wn.id), hidden: ((os = RC(tt)) == null ? void 0 : os.id) ?? null, cover: tt.cover } : null), Co = Wt), Nt !== Dr && (m.setGiftStop(Nt), Dr = Nt);
    const St = !me && (p == null ? void 0 : p.reason) === "arriving";
    St !== Nr && ((er = m.setGiftWait) == null || er.call(m, St), Nr = St);
    const _n = !!tt && (!!K || !!((ct = c.albumLock) != null && ct.locked));
    _n !== pa && ((on = m.setGiftLock) == null || on.call(m, _n), pa = _n), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(c.step) && ((ln = m.forgetWallets) == null || ln.call(m));
  };
  let Rt = !1;
  const xn = /* @__PURE__ */ new Map(), ya = (c) => {
    if (!(c.step === "fund" && !c.depositPending && !!c.gift && !!c.listening && c.balance === 0n && !c.entries.some((p) => p.kind === "play") && (c.brandNew || c.createdHere))) return null;
    let m = xn.get(c.listening);
    return m === void 0 && (m = Date.now(), xn.set(c.listening, m)), Date.now() - m < zu ? m : null;
  }, ma = (c) => c.step === "fund" && !c.depositPending && !!c.gift && c.balance === 0n && !c.entries.some((h) => h.kind === "play") && !!c.listening && xn.has(c.listening), No = (c) => c ? c.slice(0, 6) + "…" + c.slice(-4) : "", eo = (c) => {
    const h = l.snapshot().playCost || 350n;
    return c > Tn ? Number((c - Tn) / h) : 0;
  }, vn = (c) => (Number(c) / 1e6).toFixed(c < 1000n ? 6 : 4), qn = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "now" : h < 60 ? `${h}m` : h < 1440 ? `${Math.round(h / 60)}h` : `${Math.round(h / 1440)}d`;
  }, Br = (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`, F = (c, h = "", m = "") => {
    const p = document.createElement(c);
    return h && (p.textContent = h), m && (p.className = m), p;
  }, vt = (c, h, m = "") => {
    const p = F("button", c, m);
    return p.type = "button", p.onclick = h, p;
  }, Vn = (c, h) => {
    const m = F("a", c);
    return m.href = h, m.target = "_blank", m.rel = "noopener", m;
  }, xi = 6, wa = 20;
  let bs = !1, _r = !1;
  const Bo = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "just now" : h < 60 ? `${h} min ago` : h < 1440 ? `${Math.round(h / 60)} h ago` : `${Math.round(h / 1440)} ${Math.round(h / 1440) === 1 ? "day" : "days"} ago`;
  };
  Zc(() => {
    _r && Lt(l.snapshot());
  });
  let Qo = null, vi = location.hash === "#give";
  vi && history.replaceState(null, "", location.pathname + location.search);
  let Ss = !1;
  const yc = ON((c) => fN({ address: c, network: "mainnet" }), () => Lt(l.snapshot())), _o = (c) => yc.get(c), es = g_(navigator.userAgent), ki = (c, h) => {
    const m = navigator.userAgent, p = m_(m), K = `${location.origin}${location.pathname}${h ? `#gift=${h}` : ""}`, me = [F("p", `You are in ${c}'s built-in browser, where passkeys often do not work. Open this page in ${p} to make your ${E.on ? "player" : "listening wallet"}${h ? E.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Oe = F("div", "", "ppp-open-row"), Ue = y_(K, m);
    if (Ue) {
      const pt = F("a", `Open in ${p}`, "primary ppp-open-in");
      pt.href = Ue, pt.dataset.homeAction = "radio:open-in-browser", Oe.append(pt);
    }
    return Oe.append(Kr("copy-page-link", "Copy link", () => K, Ue ? "" : "primary", () => Lt(l.snapshot()))), me.push(Oe, F("p", `If that does not open ${p}, use ${c}'s menu (••• or ⋮) and choose "Open in ${p === "your browser" ? "browser" : p}", or paste the copied link there.`, "ppp-mute")), me;
  }, kt = (c) => _o(c) ?? No(c), to = (c) => c.slice(0, 2).map(kt).join(" and ") + (c.length > 2 ? ` and ${c.length - 2} more` : ""), xs = /* @__PURE__ */ new Map();
  let fo = !1;
  const Fr = (c) => !c || /^(?:Inscription )?#\d+$/.test(c.trim()), ho = () => {
    fo || (fo = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : null).then((c) => {
      for (const h of Array.isArray(c == null ? void 0 : c.tracks) ? c.tracks : []) {
        const m = Number(h == null ? void 0 : h.id);
        Number.isSafeInteger(m) && xs.set(m, { title: typeof h.title == "string" ? h.title : void 0, artist: typeof h.artist == "string" ? h.artist : void 0 });
      }
      Lt(l.snapshot());
    }).catch(() => {
      fo = !1;
    }));
  }, hr = (c, h) => {
    const m = xs.get(c), p = jm(c, [m == null ? void 0 : m.title, h == null ? void 0 : h.title].find((me) => !Fr(me)) || ""), K = Dm(c, (m == null ? void 0 : m.artist) || (h == null ? void 0 : h.artist) || "");
    return { title: p, artist: K };
  }, ts = (c) => {
    const { title: h, artist: m } = hr(c.song, c);
    return h ? `“${h}”${m ? ` — ${m}` : ""}` : `Song #${c.song}${m ? ` — ${m}` : ""}`;
  }, vs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, mc = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function wc(c) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(c.step) ? ["", ""] : c.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : c.step === "over" ? ["TOO MUCH", "bad"] : c.step === "locked" ? ["LOCKED", "mute"] : c.step === "intro" || c.step === "link" ? ["", ""] : c.step === "fund" ? c.depositPending ? ["ON ITS WAY", "warn"] : c.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : c.payingOn && c.session && c.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function ir(c, h, m = "", p) {
    const K = F("dt", c), me = F("dd", h, m);
    return p && me.append(" ", p), [K, me];
  }
  const vr = document.getElementById("ppp-top"), wn = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, pr = () => {
    var h;
    const c = window.XtrataRadioConnectStacks;
    c ? c() : (h = document.getElementById("radio-wallet-connect")) == null || h.click();
  }, Ai = () => {
    var h, m;
    const c = l.snapshot();
    if (c.step === "connect" || c.step === "wrong-wallet") {
      pr();
      return;
    }
    if (c.step === "elsewhere" && ((h = c.gate) != null && h.radioUrl)) {
      location.href = c.gate.radioUrl;
      return;
    }
    if (c.step === "locked" && !c.armed && !c.busy && l.unlock(), c.step === "ready" && ((m = c.giftStop) == null ? void 0 : m.reason) === "off" && !c.busy && l.switchOn(), c.step === "fund" && c.solo && !c.depositPending && !c.busy) {
      k();
      return;
    }
    wn();
  };
  vr && (vr.onclick = Ai);
  const po = (c, h, m, p = "") => c.standIn && !c.mainConnected ? vt(`Connect ${kt(c.standIn)} to add STX`, pr, p) : vt(h, m, p), Ei = (c) => {
    l.useLinked(c).then(() => wn());
  };
  let go = null;
  const ns = () => {
    const c = mw(l.snapshot(), kt);
    return c.length ? go || (go = new Promise((h) => {
      var Tt;
      const m = F("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let p = null;
      const K = (At) => {
        p = At, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), go = null, h(p);
      }), m.addEventListener("click", (At) => {
        At.target === m && K(null);
      });
      const me = (At, Nt, tt, Wt, St = !1) => {
        const _n = F("button", "", "ppp-connect__opt " + tt);
        return _n.type = "button", _n.disabled = St, _n.onclick = Wt, _n.append(F("b", At), F("span", Nt)), _n;
      }, Oe = F("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Oe.id = "ppp-connect-title";
      const Ue = c.map((At) => me(At.label, At.detail, "is-music", () => {
        if (K("music"), At.action === "linked" && At.main) {
          Ei(At.main);
          return;
        }
        const Nt = mw(l.snapshot(), kt).find((tt) => tt.action !== "linked");
        (Nt == null ? void 0 : Nt.action) === "create" ? l.create() : (Nt == null ? void 0 : Nt.action) === "unlock" && l.unlock(), wn();
      }, !!At.disabled)), pt = me("Xverse or Leather", "If you already use one.", "is-stacks", () => K("stacks")), tn = vt("Cancel", () => K(null), "quiet ppp-connect__cancel");
      m.append(Oe, ...Ue, pt, tn), document.body.appendChild(m), m.showModal(), (Tt = Ue.find((At) => !At.disabled)) == null || Tt.focus();
    }), go) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = ns;
  const Bn = document.getElementById("playerId");
  let $i = 0, yo = "";
  Bn && (Bn.onclick = async () => {
    const c = Bn.dataset.address;
    if (!c) return;
    const h = await D2(c);
    $i = Date.now(), Bn.classList.toggle("is-copied", h), Bn.querySelector(".who-t").textContent = h ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - $i >= 1400 && (Bn.classList.remove("is-copied"), yo = "", ba(l.snapshot()));
    }, 1500);
  });
  function ba(c) {
    if (!Bn) return;
    const h = hw(c);
    if (Bn.hidden = !h, !h) {
      delete Bn.dataset.address, yo = "";
      return;
    }
    if (Date.now() - $i < 1400) return;
    const m = _o(h), p = m ? o_(m) : r_(h);
    if (p + h === yo) return;
    yo = p + h, Bn.dataset.address = h, Bn.classList.toggle("is-name", !!m), Bn.querySelector(".who-t").textContent = p;
    const K = `Your player${m ? ` · ${m}` : ""} · ${h}. Tap to copy the address.`;
    Bn.title = K, Bn.setAttribute("aria-label", K);
  }
  function ks(c) {
    if (ba(c), !vr) return;
    const h = (K, me, Oe) => {
      vr.hidden = !1, vr.className = "ppp-top" + (me ? " is-" + me : ""), vr.replaceChildren(F("span", "", "dot"), document.createTextNode(K)), vr.title = Oe;
    }, m = (K) => {
      h("", "on", "Every play counts for the song’s owner");
      const me = F("span");
      me.append(`${K.toLocaleString()} plays`, F("span", " left", "ppp-top-left")), vr.append(me);
    }, p = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0;
    switch (c.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        vr.hidden = !0;
        return;
      case "elsewhere":
        return h("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        vr.hidden = !0;
        return;
      case "intro":
        return h("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return h(`Connect ${kt(c.linked)}`, "warn", `This device's listening wallet belongs to ${kt(c.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return h("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return h("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return c.depositPending ? h("Plays on their way", "quiet", "Plays start by themselves when they land") : h(c.entries.some((K) => K.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return c.phrase ? h("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : h("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return h("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return c.payingOn && p > 0 && !c.giftStop ? m(p) : h("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Qn = document.getElementById("pppNudge"), rs = document.getElementById("onair");
  (B0 = Qn == null ? void 0 : Qn.querySelector("button")) == null || B0.addEventListener("click", () => Ai());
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
  let T = !1, z = 0, X = 0;
  function He(c) {
    if (!y) return;
    const h = (c.step === "intro" || c.step === "connect" || c.step === "elsewhere") && !c.gift;
    h && !T && (T = !0, f("/radio/giveaway/players").then((p) => {
      (p == null ? void 0 : p.state) !== "open" || typeof p.free != "number" || typeof p.total != "number" || p.free <= 0 || (z = p.free, X = p.total, He(l.snapshot()));
    }).catch(() => {
    })), y.hidden = !(h && z > 0);
    const m = y.querySelector(".claim-n");
    m && z > 0 && (m.textContent = `${z.toLocaleString()} of ${X.toLocaleString()} left`);
  }
  const ye = document.getElementById("youStatus");
  function We(c) {
    if (!ye || c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, m = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "intro" || c.step === "connect" || c.step === "elsewhere";
    ye.dataset.on = m ? "1" : "0";
    const K = ye.querySelector("b"), me = ye.querySelector(".you-status__t > span");
    !K || !me || (K.textContent = m ? "Connected to Xtrata Music" : p ? "No player connected" : "Your player is not connected", me.textContent = m ? "Every play goes to the artist, and your likes are saved." : p ? "Connect a player to play songs and pay the artists you listen to." : c.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function Ze(c) {
    if (c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, m = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "fund" && c.depositPending, K = c.step === "elsewhere" && !t, me = m || p || K ? "" : S[c.step] ?? "", Oe = m ? "on" : K ? "free" : me ? "off" : "";
    Oe ? document.documentElement.dataset.ppp = Oe : delete document.documentElement.dataset.ppp, rs && (rs.hidden = !Oe || Oe === "free", rs.querySelector(".onair-sub").textContent = m ? `${h.toLocaleString()} plays left` : "Plays off"), Qn && (Qn.hidden = Oe !== "off" && Oe !== "free", Qn.classList.toggle("is-free", Oe === "free"), Oe === "free" ? (Qn.querySelector(".nudge-t").textContent = "You’re on the free player", Qn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Qn.querySelector("button").textContent = "Get a player") : Oe === "off" && (Qn.querySelector(".nudge-t").textContent = me, Qn.querySelector(".nudge-s").textContent = Y(c) && c.step === "intro" ? E_ : "Until then you hear the first 30 seconds of each song.", Qn.querySelector("button").textContent = B[c.step] ?? "Start"));
  }
  let wt = "";
  function bt(c) {
    var me;
    let h = e.querySelector(".ppp-move");
    if (!h) {
      const Oe = e.querySelector(".ppp-wallets");
      if (!Oe) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-move", h.append(F("summary", "⇄ Move to another player"), F("div", "", "ppp-move-body")), Oe.after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => Lt(l.snapshot()));
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-move-body"), K = rt.body(h.open);
    p.contains(document.activeElement) && ((me = document.activeElement) == null ? void 0 : me.tagName) === "INPUT" || p.replaceChildren(...K ?? []);
  }
  function $n(c) {
    let h = e.querySelector(".ppp-umbrella");
    if (!h) {
      const Ue = e.querySelector(".ppp-folds");
      if (!Ue) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella", h.append(F("summary", "👥 Your wallets"), F("div", "", "ppp-umbrella-body")), Ue.prepend(h);
    }
    N.walking() && (h.open = !0), h.ontoggle ?? (h.ontoggle = () => Lt(l.snapshot()));
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-umbrella-body"), K = N.body(h.open), me = N.summary();
    h.querySelector("summary").textContent = "👥 Your wallets" + (me ? " · " + me : "");
    const Oe = document.activeElement;
    Oe && p.contains(Oe) && Oe.tagName === "INPUT" && Oe.type === "text" || p.replaceChildren(...K ?? []);
  }
  function Kn(c) {
    let h = e.querySelector(".ppp-collab");
    if (!h) {
      const m = e.querySelector(".ppp-umbrella");
      if (!m) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-collab";
      const p = F("div", "", "ppp-umbrella-body");
      p.append(
        F("p", "Coming soon: invite other artists to a release with you. You set it all up (songs, format, copies, price), each artist signs to let their songs in, and it goes on sale once everyone has. Each sale is split equally by song.", "ppp-mute"),
        F("p", "Proposals other artists send you will wait here for you to accept or decline.", "ppp-mute")
      ), h.append(F("summary", "🤝 Collaborations · coming soon"), p), m.after(h);
    }
    h.hidden = !(c.slot === 0 && c.listening && ["ready", "fund", "over", "link"].includes(c.step));
  }
  function mo(c) {
    const h = F("div", "", "ppp-pick");
    c.funderMultiple && c.returnToKind === "funder" && h.append(F("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), c.returnToKind === "funder" && h.append(F("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = F("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = wt, m.oninput = () => {
      wt = m.value;
    };
    const p = vt(c.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      l.setReturnAddress(m.value), wt = "";
    }, "tiny");
    return h.append(m, " ", p), c.returnToKind === "chosen" && h.append(" ", vt("Back to the funder", () => l.clearReturnAddress(), "tiny")), h;
  }
  const Ii = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function ar() {
    const c = F("p", Ii + " ", "ppp-mute");
    return c.append(Vn("Xverse", "https://www.xverse.app/download"), " · ", Vn("Leather", "https://leather.io/install-extension")), c;
  }
  let Mo = "";
  const Sa = (c) => {
    const h = document.documentElement, m = c.solo && !c.main ? c.listening ? No(c.listening) : "new" : "", p = Am() ? "1" : "", K = c.standIn && !c.mainConnected ? kt(c.standIn) : "";
    `${m}|${p}|${K}` !== Mo && (Mo = `${m}|${p}|${K}`, m ? h.dataset.pppSolo = m : delete h.dataset.pppSolo, K ? h.dataset.pppAs = K : delete h.dataset.pppAs, p ? h.dataset.pppWalletInstalled = p : delete h.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const c of [1500, 4e3, 9e3]) setTimeout(() => Lt(l.snapshot()), c);
  function wo(c, h = "") {
    const m = F("div", "", "ppp-topup"), p = As(c);
    m.append(F("span", "Add plays from My player: ", "ppp-mute"));
    for (const K of gu) {
      const me = vt(`+${K.toLocaleString()}`, () => void l.topUpAlbum(K), h);
      me.disabled = p === void 0 || p < K || c.depositPending || !!c.busy, m.append(me);
    }
    return p !== void 0 && p < gu[0] && m.append(F("p", "My player needs plays first (switch to My player above).", "ppp-mute")), m;
  }
  const As = (c) => {
    var p;
    const h = (p = c.likeFunds) == null ? void 0 : p.balance;
    if (h === void 0 || !c.playCost) return;
    const m = h - Tn - 6000n;
    return m > 0n ? Number(m / c.playCost) : 0;
  };
  function K2(c) {
    const h = c.likeFunds;
    if (!h || !h.album || !h.low && !h.pending) return [];
    if (h.low || (Rt = !1), h.low && !Rt) return [];
    const m = F("div", "", "ppp-pick ppp-lowbox");
    if (!h.low) {
      if (!h.txid) return [];
      const K = F("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return h.txid && K.append(Vn("View", Br(h.txid))), m.append(K), [m];
    }
    m.append(F("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(F("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(F("p", h.address, "ppp-addr-full"));
    const p = F("div", "", "ppp-open-row");
    if (p.append(Kr("copy-likes-address", "Copy address", () => h.address, "primary", () => Lt(l.snapshot()))), h.main && !c.solo) {
      const K = ds - (h.balance ?? 0n);
      K > 0n && p.append(po(c, `Pay ${io(K)} STX from my wallet`, () => void l.topUpLikes(), "primary"));
    }
    return m.append(p), m.append(F("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const Ed = (c) => {
    const h = F("div", "", "ppp-wait");
    h.dataset.since = String(c.since), h.dataset.grace = String(c.graceMs), h.setAttribute("role", "progressbar"), h.setAttribute("aria-label", "Your plays are arriving");
    const m = F("p", "", "ppp-wait-t"), p = F("div", "", "ppp-wait-track");
    return p.append(F("div", "", "ppp-wait-fill")), h.append(m, p), x0(h), h;
  };
  function x0(c) {
    const h = Number(c.dataset.since), m = Number(c.dataset.grace) || 6e4, p = Math.max(0, Date.now() - h), K = c.querySelector(".ppp-wait-fill"), me = c.querySelector(".ppp-wait-t");
    if (p < m) {
      const Oe = Math.ceil((m - p) / 1e3);
      K.style.width = Math.max(4, Math.min(95, p / m * 100)).toFixed(0) + "%", me.textContent = `Loading your plays · ${Oe}s`, c.classList.remove("is-long"), c.setAttribute("aria-valuenow", String(Math.round(p / m * 100)));
    } else
      K.style.width = "", me.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", c.classList.add("is-long"), c.removeAttribute("aria-valuenow");
  }
  let v0 = 0;
  setInterval(() => {
    const c = document.querySelectorAll(".ppp-wait");
    if (!c.length) {
      v0 = 0;
      return;
    }
    c.forEach(x0), ++v0 % 10 === 0 && Lt(l.snapshot());
  }, 1e3);
  let $d = null;
  function Y2(c) {
    if (c.step === "loading" && $d !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(c.step) || !!c.busy || c.armed || !!H.pendingCode() && !["ready", "fund", "over"].includes(c.step);
    m !== $d && ($d = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function Lt(c) {
    var F0, j0, R0, z0, V0, X0, G0, q0, K0, Y0, W0, J0, Z0, Q0, eg, tg, ng;
    if (Ce.sync(), ke && ["ready", "fund", "over"].includes(c.step) && !c.busy) {
      const xe = ke;
      ke = null, c.root === xe.root && c.slot !== xe.slot && l.openAlbum(xe.slot);
    }
    const h = H.inProgress(c), m = ya(c), p = h && c.step === "fund" ? { ...c, depositPending: !0 } : m !== null ? { ...c, depositPending: !0, arrival: { since: m, graceMs: zu } } : c, K = p.error === Vu;
    if (pe(), G(c), he(c), Kt = Sn(c), To(c, p), Y2(p), Sa(p), !h && H.inProgress(c)) return;
    if (ks(p), Q == null || Q.render(hw(p)), Ct(), Ze(p), He(p), We(p), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(p.step), n.textContent = p.step === "loading" || !p.gate ? E.on ? $_ : "Checking your listening wallet…" : E.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = p.step === "off", e.hidden) {
      _(p, !1);
      return;
    }
    const [me, Oe] = wc(p), Ue = s(".ppp-state");
    Ue.textContent = me, Ue.className = "ppp-state" + (Oe ? " ppp-state--" + Oe : ""), Ue.hidden = !me;
    const pt = !!p.busy || p.armed, tn = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(p.step) && (pt || !["intro", "loading"].includes(p.step));
    o.hidden = !tn, o.classList.toggle("ppp-frame--rest", !pt && !Ss);
    const Tt = p.busy && i.test(p.busy) ? p.busy : "";
    o.classList.toggle("ppp-frame--ask", !!Tt), Tt && Tt !== a && requestAnimationFrame(() => u(!1)), a = Tt;
    const At = s(".ppp-frame-label");
    At.hidden = !0;
    const Nt = kT(p) ?? Qo;
    Qo = Nt;
    const tt = "xtrata.radio.ppp.heard.v1", Wt = (() => {
      try {
        return localStorage.getItem(tt) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Wt && p.entries.some((xe) => xe.kind === "play"))
      try {
        localStorage.setItem(tt, "1");
      } catch {
      }
    const St = Wt || p.slot > 0 && ((((F0 = p.likeFunds) == null ? void 0 : F0.balance) ?? 0n) > 0n || W.count() > 1), _n = Y(p), it = !_n && ET({ ...p, heard: St }, Nt);
    s(".ppp-badge").hidden = !it;
    const Jt = s(".ppp-steps"), Mn = s(".ppp-stage");
    Jt.hidden = Mn.hidden = !it, Nt && it && (Jt.replaceChildren(...zh(p.solo).map((xe, Re) => {
      const Et = F("li", "", Re < Nt.at ? "done" : Re === Nt.at ? Nt.blocked ? "now blocked" : "now" : "");
      return Et.append(F("span", Re < Nt.at ? "✓" : String(Re + 1), "n"), xe), Re === Nt.at && Et.setAttribute("aria-current", "step"), Et;
    })), Mn.textContent = Nt.caption, Mn.className = "ppp-stage " + (Nt.at >= zh(p.solo).length ? "ppp-ok" : Nt.blocked ? "ppp-bad" : "ppp-cyan"));
    const no = s(".ppp-facts"), Yn = [];
    p.main && ((j0 = p.gate) != null && j0.here) && !p.solo && Yn.push(...ir("Your wallet", kt(p.main), "ppp-addr-short"));
    const os = () => {
      if (!p.listening) return;
      const xe = Kr("copy-listening", "Copy", () => p.listening || "", "tiny", () => Lt(l.snapshot()));
      Yn.push(...ir(p.slot > 0 ? "Album wallet" : p.linked ? "My player (technical)" : "My player wallet", No(p.listening), "ppp-addr-short", xe));
    };
    if (p.linked || os(), p.listening && p.step !== "intro") {
      const xe = (() => {
        try {
          return N.chosenMain();
        } catch {
          return;
        }
      })();
      if (p.linked && xe && xe !== p.linked)
        Yn.push(...ir("Credited to", `${kt(xe)} · plays, likes and awards (your main name)`, "ppp-ok")), Yn.push(...ir("Returns go to", `${kt(p.linked)} · your linked wallet`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), os();
      else if (p.linked)
        Yn.push(...ir("Credited to", `${kt(p.linked)} · plays, likes and returns`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), os();
      else if (p.solo) {
        p.creditedTo && Yn.push(...ir("Credited to", `${kt(p.creditedTo)} · plays and likes`, "ppp-ok"));
        const Re = p.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : p.returnTo ? `${kt(p.returnTo)} · ${p.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : p.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Yn.push(...ir("Returns go to", p.gift ? Re : p.returnTo && !_o(p.returnTo) ? Re.replace(No(p.returnTo), p.returnTo) : Re, p.returnTo && !p.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Yn.push(...ir("Linked to", "not linked yet", "ppp-warn"));
    }
    if (p.linkedListening.length && ((R0 = p.gate) != null && R0.here)) {
      const xe = p.linkedListening.map((Re) => No(Re) + (Re === p.listening ? " (this one)" : "")).join(", ");
      Yn.push(...ir(p.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", xe, "ppp-addr-short"));
    }
    if (p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step)) {
      const xe = p.step === "fund" && p.depositPending ? "ppp-mute" : p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Yn.push(...ir("Balance", `${io(p.balance)} STX · about ${p.playsLeft.toLocaleString()} plays`, xe));
    }
    const er = p.entries.find((xe) => xe.kind === "play");
    er && ho(), er && Yn.push(...ir("Last paid song", `${ts(er)} → ${kt(er.recipient)}`, vs[er.status] || "")), no.replaceChildren(...Yn), no.hidden = !Yn.length;
    const ct = [], on = [], ln = [], Wn = [], _0 = Gn(BigInt(((z0 = p.gate) == null ? void 0 : z0.limits.playFee) ?? "300")), M0 = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${io(Fu)} STX to the song holder, plus a ${io(_0 - Fu)} STX network fee.`, P0 = !!p.busy;
    switch (p.step) {
      case "elsewhere": {
        if (ct.push(F("p", "Pay artists as you listen.")), (V0 = p.gate) != null && V0.radioUrl) {
          const Re = F("p");
          Re.append(Vn("Open the pay-per-play radio →", p.gate.radioUrl)), ct.push(Re);
        }
        on.push(F("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (p.linked) {
          const Re = [p.linked, ...p.others];
          ct.push(F("p", Re.length > 1 ? `This device has listening wallets for ${to(Re)}.` : `This device has a listening wallet for ${kt(p.linked)}.`)), on.push(F("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Re.slice(0, 3).forEach((Et, gn) => ln.push(vt(`Open ${kt(Et)}`, () => Ei(Et), gn === 0 ? "primary" : "")));
        } else
          ct.push(F("p", "Connect your wallet to pay artists as you listen.")), on.push(F("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        ct.push(F("p", `This device's listening wallet belongs to ${kt(p.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), on.push(F("p", `You are connected as ${kt(p.main)}. Switch to the linked wallet to continue listening.`)), on.push(F("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), ln.push(vt("Switch wallet", pr, "primary"));
        break;
      case "not-invited":
        ct.push(F("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        ct.push(F("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        ct.push(F("p", "Every play counts for the song’s owner, on-chain.")), on.push(F("p", M0)), on.push(F("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), on.push(F("p", p.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !p.solo && p.main && p.others.length ? (ct.push(F("p", `This device already has a listening wallet for ${to(p.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), on.push(F("p", `Otherwise, set up a new listening wallet for ${kt(p.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !p.solo && p.main && on.push(F("p", `This is the listening wallet for ${kt(p.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), p.solo && on.push(F("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const xe = H.liveGift();
        ln.push(vt(xe ? "Claim my gift · no wallet needed" : p.solo ? "Start listening · no wallet needed" : p.others.length && p.main ? `Set up for ${kt(p.main)}` : "Start listening", () => void l.create(I.claiming() ? { another: !0 } : void 0), "primary")), !xe && !p.solo && p.main && p.others.length && ln.push(vt("Switch wallet", pr)), !xe && p.solo && ln.push(vt("I have a Stacks wallet", pr)), ln.push(vt("I already have a listening wallet", () => void l.unlock(!0))), xe && ln.push(vt("Not now", () => H.setAside(), "quiet"));
        break;
      case "locked":
        p.armed || (ct.push(F("p", "Locked.", "ppp-mute")), ln.push(vt("Unlock", () => void l.unlock(), "primary"))), p.standIn ? Wn.push(vt("Use a different listening wallet", () => void ns().then((Re) => {
          Re === "stacks" && pr();
        }), "quiet")) : Wn.push(vt("Use a different listening wallet", () => void l.unlock(!0), "quiet"));
        break;
      case "link":
        ct.push(F("p", `Link to ${kt(p.main)} · free`)), on.push(F("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), on.push(F("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), ln.push(vt(p.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void l.link(), "primary"));
        break;
      case "loading":
        ct.push(F("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (p.depositPending ? p.arrival && ct.push(Ed(p.arrival)) : ma(p) ? ct.push(F("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (X0 = p.gift) != null && X0.player ? ct.push(F("p", "Out of plays · add more to keep listening", "ppp-bad")) : p.entries.length ? ct.push(F("p", "No plays left · add plays to keep counting", "ppp-bad")) : ct.push(F("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / _0)).toLocaleString()} plays`)), p.entries.length && on.push(F("p", "Playback is paused until your top-up confirms.")), p.payingOn && !p.entries.length && on.push(F("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), h ? on.push(F("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : p.depositPending ? on.push(F("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : p.solo ? (on.push(F("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), on.push(F("p", p.listening || "", "ppp-addr-full")), p.listening && !p.depositPending && ln.push(Kr("copy-address", "Copy my address", () => p.listening || "", "primary", () => Lt(l.snapshot())))) : on.push(F("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), p.depositPending && p.depositTxid) {
          const Re = F("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Re.append(Vn("View", Br(p.depositTxid))), ct.push(Re);
        } else p.allowance > 0n && !p.solo && !p.depositPending && ln.push(po(p, `Deposit ${io(p.allowance)} STX from my wallet`, () => void l.deposit(), "primary"));
        break;
      }
      case "over":
        p.phrase ? (ct.push(F("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), ct.push(F("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), ln.push(vt("Back up my player · 24 words", () => void l.backup(), "primary"))) : (ct.push(F("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), ct.push(F("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), p.solo && !p.returnTo && (ct.push(F("p", p.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), ct.push(mo(p))), (!p.solo || p.returnTo) && ln.push(vt("Return excess", () => void l.returnFunds("excess"), p.phrase ? "" : "primary"), vt("Return all", () => void l.returnFunds("all")));
        break;
      case "ready":
        if (p.payingOn && p.session && p.session.playsLeft > 0 && ((G0 = p.giftStop) == null ? void 0 : G0.reason) !== "off") {
          const Re = Math.min(p.session.playsLeft, p.playsLeft);
          ct.push(F("p", `${Re.toLocaleString()} plays left`, "ppp-ok")), on.push(F("p", M0 + " The heart likes or unlikes from this wallet for 0.0003 STX.")), ln.push(vt("Switch off", () => void l.switchOff()));
        } else
          ct.push(F("p", "Switch on music support to listen.", "ppp-mute")), ln.push(vt("Switch plays on", () => void l.switchOn(), "primary"));
        p.queued && ct.push(F("p", p.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${p.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), p.balanceState === "low" && ct.push(F("p", "Running low on plays", "ppp-warn")), p.aboveTarget && ct.push(F("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), p.depositPending ? ct.push(F("p", "Plays on their way…", "ppp-warn")) : p.allowance > 0n && p.balanceState !== "ok" && !p.solo && ln.push(po(p, `Top up ${io(p.allowance)} STX`, () => void l.deposit()));
        break;
    }
    if (p.solo && p.listening && !p.depositPending) {
      const xe = p.step === "fund", Re = p.step === "ready" && (p.balanceState === "low" || !!p.gift && p.giftPlays <= 20);
      xe ? ln.unshift(vt("Add plays", () => k(), "primary")) : Re ? ln.push(vt("Add plays", () => k(), "primary")) : p.step === "ready" && Wn.push(vt("Add plays", () => k(), "quiet"));
    }
    if (p.solo && p.walletCannotSolo && on.push(F("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), p.solo && ["fund", "ready"].includes(p.step) && ((p.balance ?? 0n) > 0n && p.slot === 0 && on.push(mo(p)), on.push(ar()), p.slot === 0 && p.step === "ready" && p.entries.some((xe) => xe.kind === "play" && xe.status === "confirmed"))) {
      const xe = F("p", "New to Stacks? ", "ppp-mute");
      xe.append(Vn("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), ct.push(xe);
    }
    if (p.walletOutdated && on.push(F("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), p.stuck && (ct.push(F("p", p.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${p.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), ln.push(vt("Clear stuck payments", () => void l.clearStuck()))), ["ready", "fund"].includes(p.step) && (p.returnTo || p.gift) && (p.balance ?? 0n) > 0n && Wn.push(vt(p.linked ? "Return all to my wallet" : p.gift ? "Return what is left…" : `Return all to ${kt(p.returnTo)}`, () => void l.returnFunds("all"), "quiet")), p.slot > 0 && ((q0 = p.gift) != null && q0.player) && ["ready", "fund"].includes(p.step) && p.giftPlays > 20 && Wn.push(wo(p, "quiet")), p.phrase && ["ready", "fund", "over"].includes(p.step) && Wn.push(vt(p.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void l.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(p.step) && Wn.push(vt("Lock", () => void l.lock(), "quiet")), tn && !pt && Wn.push(vt(Ss ? "Hide listening wallet box" : "Show listening wallet box", () => {
      Ss = !Ss, Lt(l.snapshot());
    }, "quiet")), [...ln, ...Wn].forEach((xe) => xe.disabled = P0), P0 && (ln.length = 0), !_n && p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step) && !(p.step === "fund" && p.depositPending && p.balance === 0n) && !((K0 = p.gift) != null && K0.player)) {
      const xe = p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad", Re = ct.at(0);
      p.step === "ready" && Re ? Re.append(F("span", ` · ${vn(p.balance)} STX`, xe)) : ct.push(F("p", `Balance ${vn(p.balance)} STX`, xe));
    }
    if (_n) {
      for (const Et of [...ln, ...Wn]) {
        const gn = x_[Et.textContent ?? ""];
        gn && (Et.textContent = gn);
      }
      for (let Et = ct.length - 1; Et >= 0; Et--) bw(ct[Et].textContent) && on.unshift(...ct.splice(Et, 1));
      for (let Et = ln.length - 1; Et >= 0; Et--) bw(ln[Et].textContent) && Wn.unshift(...ln.splice(Et, 1));
      const xe = p.entries.some((Et) => Et.kind === "play"), Re = A_(p.step, { played: xe, arriving: p.depositPending });
      Re.length && ct.length && Re.shift(), ct.push(...Re.map((Et) => F("p", Et, "ppp-mute")));
    }
    if ((Y0 = p.gift) != null && Y0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(p.step)) {
      const xe = F("p", "", "ppp-gift");
      xe.append(`💿 Album · ${p.gift.player.title}`), p.gift.player.subtitle && xe.append(" · ", p.gift.player.subtitle);
      const Re = ["ready", "fund", "over"].includes(p.step) && p.balance !== void 0 ? p.giftPlays === 0 && p.depositPending ? F("span", " · plays on their way", "ppp-warn") : F("span", p.giftPlays === 0 ? " · no plays left" : ` · ${p.giftPlays.toLocaleString()} ${p.giftPlays === 1 ? "play" : "plays"} left`, p.giftPlays === 0 ? "ppp-bad" : p.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Re && xe.append(Re);
      const Et = (W0 = ct.at(0)) == null ? void 0 : W0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (p.step === "ready" && Et && /STX/.test(Et.textContent ?? "") && Et.remove(), ct.unshift(xe), p.giftPlays <= 20 && ["ready", "fund"].includes(p.step) && !p.depositPending)
        if (p.slot > 0)
          ct.splice(1, 0, F("p", p.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), wo(p, "primary"));
        else {
          const gn = F("p", p.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          gn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), gn.append(Vn("Xverse", "https://www.xverse.app/download"), " and ", Vn("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), ct.splice(1, 0, gn);
        }
    }
    if (p.gift && !p.linked && ["fund", "ready", "over"].includes(p.step) && p.returnPlan.state === "ready") {
      const xe = p.returnPlan, Re = F("div", "", "ppp-pick");
      Re.append(F("p", xe.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const Et = F("ul", "", "ppp-gift-list");
      xe.steps.forEach((gn, xc) => {
        const Cs = gn.kind === "gift" ? "the unused gift" : gn.kind === "deposit" ? "what was added to it" : "the rest", Mr = F("li");
        Mr.append(F("span", `${xc + 1}. ${io(BigInt(gn.send))} STX · ${Cs}`, "t"), F("span", gn.to ? ` → ${kt(gn.to)}` : " → choose an address below", gn.to ? "ppp-mute" : "ppp-warn")), Et.append(Mr);
      }), Re.append(Et), xe.kept && Re.append(F("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), xe.steps.some((gn) => !gn.to) && Re.append(mo(p)), Re.append(vt(xe.steps.length > 1 ? `Confirm part 1 of ${xe.steps.length}` : "Confirm and return", () => void l.returnFunds("all"), "primary")), ct.push(Re);
    }
    const $s = W2(p), ss = R ? $s : null, xa = ft(p, !!ss), rx = xa === "gift" || xa === "arriving" || xa === "new", Cd = ss ? null : I.lines(c), Td = Cd && !I.claiming() ? Cd : [...Cd ?? [], ...H.banner(c, { bare: !!ss || xa === "gift" || xa === "arriving" })], dl = es && (H.pendingCode() || ["intro", "locked", "unsupported"].includes(p.step)) ? ki(es, H.pendingCode()) : [];
    ss || (ct.unshift(...Td), ct.push(...K2(p)), ct.unshift(...dl)), p.solo && p.creditedTo && p.listening && !["intro", "off", "elsewhere", "loading"].includes(p.step) && ct.unshift(F("p", `This is ${kt(p.creditedTo)}'s listening wallet. Plays and likes count for ${kt(p.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...ct);
    const Nd = document.querySelector(".ppp-switch");
    if (Nd) {
      const xe = W.latest(), Re = p.slot > 0, Et = ["fund", "ready", "over"].includes(p.step) && (Re || !!xe);
      if (Nd.hidden = !Et, Et) {
        const gn = (Mr, hl, pl, Hd) => {
          const Ea = vt("", Hd, "ppp-tab");
          return Ea.setAttribute("aria-pressed", String(pl)), Ea.append(F("span", Mr, "tt"), F("span", hl === void 0 ? "…" : `${eo(hl).toLocaleString()} plays`, "ts")), Ea.disabled = !!p.busy, Ea;
        }, xc = Re ? ((Z0 = (J0 = p.gift) == null ? void 0 : J0.player) == null ? void 0 : Z0.title) ?? "Album" : xe.title, Cs = vt("View all albums" + (W.count() > 1 ? ` (${W.count()})` : ""), () => {
          if (ul()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Mr = document.querySelector(".ppp-shelf");
          Mr && (Mr.hidden = !1, Mr.open = !Mr.open, Cs.setAttribute("aria-expanded", String(Mr.open)), Mr.open && requestAnimationFrame(() => Mr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Cs.setAttribute("aria-expanded", String(!!((Q0 = document.querySelector(".ppp-shelf")) != null && Q0.open))), Nd.replaceChildren(
          gn("🎧 My player", Re ? (eg = p.likeFunds) == null ? void 0 : eg.balance : p.balance, !Re, () => {
            Re && l.openAlbum(0);
          }),
          gn("💿 " + xc, Re ? p.balance : void 0, Re, () => {
            !Re && xe && l.openAlbum(xe.slot);
          }),
          Cs
        );
      }
    }
    const Is = W.render(p), va = document.querySelector(".ppp-shelf"), ka = ul() ? document.getElementById("shelfBox") : null;
    if (ka)
      W.count() > 6 ? ka.dataset.many = "1" : delete ka.dataset.many, Is ? ka.firstChild !== Is && ka.replaceChildren(Is) : ka.replaceChildren(), va && (va.hidden = !0), O(!!Is);
    else if (va) {
      va.hidden = !Is;
      const xe = va.querySelector("summary");
      xe && (xe.textContent = W.count() > 0 ? `♪ My albums (${W.count()})` : "♪ My albums");
      const Re = va.querySelector(".ppp-shelf-body");
      Is && Re && !Re.contains(Is) && Re.replaceChildren(Is);
    }
    const Sc = H.renderFold(c);
    if (s(".ppp-gifts").hidden = !Sc, Sc && !s(".ppp-gift-body").contains(Sc) && s(".ppp-gift-body").replaceChildren(Sc), Sc && vi) {
      vi = !1;
      const xe = s(".ppp-gifts");
      xe.open = !0, requestAnimationFrame(() => xe.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Ls = document.querySelector("#ppp .ppp-featured"), fl = ul() ? document.getElementById("rackBox") : null, Li = p.step === "ready" ? Ie.render() : null;
    fl ? (Li ? fl.firstChild !== Li && fl.replaceChildren(Li) : fl.replaceChildren(), Ls && (Ls.hidden = !0, Ls.firstChild && Ls.replaceChildren())) : Ls && (Ls.hidden = !Li, Li && Ls.firstChild !== Li && Ls.replaceChildren(Li));
    const Bd = document.querySelector("#ppp .ppp-release-in-slot");
    if (Bd) {
      const xe = ["off", "elsewhere", "unsupported"].includes(p.step) ? [] : Ce.banner();
      Bd.hidden = !xe.length, Bd.replaceChildren(...xe);
    }
    const Aa = document.querySelector("#ppp .ppp-release");
    if (Aa) {
      const xe = ["off", "elsewhere", "unsupported"].includes(p.step) || Q ? null : Ce.fold();
      if (Aa.hidden = !xe, xe) {
        const Re = document.activeElement instanceof HTMLElement && Aa.contains(document.activeElement) ? document.activeElement : null, Et = ((tg = Aa.querySelector(".ppp-release-songs")) == null ? void 0 : tg.scrollTop) ?? 0;
        (ng = Aa.querySelector(".ppp-release-body")) == null || ng.replaceChildren(...xe);
        const gn = Aa.querySelector(".ppp-release-songs");
        gn && Et && (gn.scrollTop = Et), Re && Re.isConnected && document.activeElement !== Re && Re.focus({ preventScroll: !0 });
      }
    }
    tx(p);
    const _d = document.querySelector("#ppp .ppp-yours");
    if (_d) {
      const xe = p.solo && !!p.listening && p.slot === 0 && ["fund", "ready"].includes(p.step);
      _d.hidden = !xe;
      const Re = _d.querySelector(".ppp-yours-body");
      if (xe && Re && Re.getAttribute("data-for") !== p.listening) {
        Re.setAttribute("data-for", p.listening);
        const Et = (Hd, ...Ea) => {
          const rg = F("details", "", "ppp-yours-item");
          return rg.append(F("summary", Hd), ...Ea), rg;
        }, gn = F("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        gn.append(F("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const xc = F("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Cs = F("p");
        Cs.append(Vn("Find a name at BNS One →", "https://bns.one"));
        const Mr = F("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), hl = F("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), pl = F("p");
        pl.append(Vn("See the giveaway →", "https://xtrata.xyz/giveaway")), Re.replaceChildren(
          Et("Give your player a name", gn, xc, F("p", p.listening, "ppp-addr-full"), Kr("copy-yours-address", "Copy my player’s code", () => l.snapshot().listening || "", "tiny", () => Lt(l.snapshot())), Cs),
          Et("Link it to a wallet you already have", Mr),
          Et("Bring a friend in", hl, pl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...on), s(".ppp-actions").replaceChildren(...ln), s(".ppp-actions2").replaceChildren(...Wn);
    const Md = p.busy || p.message || "", H0 = s(".ppp-msg"), Pd = Md && ct.some((xe) => (xe.textContent ?? "").startsWith(Md.replace(/[.✓\s]+$/, ""))) ? "" : Md, O0 = !Pd && !p.error ? p.notice : K && !Pd ? p.error : "";
    H0.textContent = Pd || O0, H0.classList.toggle("is-warn", !!O0), s(".ppp-err").textContent = K ? "" : p.error;
    const ox = p.entries.filter((xe) => xe.kind === "play");
    s(".ppp-recent").hidden = !p.entries.length, s(".ppp-recent-list").replaceChildren(...ox.slice(0, 5).map((xe) => {
      const Re = F("li"), Et = xe.status === "confirmed" ? "ok" : xe.status === "failed" ? "bad" : "warn";
      return Re.append(F("span", "", "d " + Et), F("span", ts(xe), "t"), F("span", qn(xe.created), "ppp-mute")), xe.txid && Re.append(Vn("tx", Br(xe.txid))), Re;
    })), ex(p), s(".ppp-wallets").hidden = !(no.childElementCount || Wn.length), $n(p), Kn(p), bt(p), s(".ppp-more").hidden = !on.length;
    const U0 = s(".ppp-history");
    U0.hidden = !p.entries.length, p.entries.length && ho(), U0.replaceChildren(F("summary", `All activity (${p.entries.length})`), ...p.entries.slice(0, 20).map((xe) => {
      const Re = F("div", "", "ppp-row"), Et = xe.kind === "play" ? [F("span", ts(xe), "ppp-song"), F("span", ` · ${io(BigInt(xe.amount))} STX to ${kt(xe.recipient)}`, "ppp-mute")] : xe.kind === "like" ? [F("span", `${xe.liked ? "♥ Liked" : "Unliked"} ${ts(xe)}`, "ppp-song"), F("span", ` · for ${p.linked ? kt(p.linked) : "this listening wallet"}`, "ppp-mute")] : [F("span", `Returned ${io(BigInt(xe.amount))} STX`, "ppp-song"), F("span", ` to ${kt(xe.recipient)}`, "ppp-mute")];
      return Re.append(
        F("span", mc[xe.status] || xe.status, "ppp-status " + (vs[xe.status] || "")),
        ...Et,
        F("span", ` · ${new Date(xe.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), xe.txid && Re.append(Vn("tx ↗", Br(xe.txid))), Re;
    })), Se == null || Se.render(ss ? Id(p, ss, [...dl, ...Td]) : null), _(p, !!ss, rx ? [...dl, ...Td] : dl, xa), Q2(p, !!ss || !!(Ke != null && Ke.showing())), nx(p, ss), Z.isOpen() && Z.refresh(), I0();
    const D0 = ($s == null ? void 0 : $s.mode) === "open" ? null : ie(p);
    q == null || q.render(($s == null ? void 0 : $s.mode) === "open" ? Id(p, $s, []) : D0 ? { ...Id(p, { mode: "open", player: D0 }, []), plays: p.balance === void 0 ? null : p.playsLeft } : null);
  }
  function ul() {
    const c = document.documentElement;
    return c.hasAttribute("data-skin") && !c.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function W2(c) {
    var p;
    if (["off", "elsewhere", "not-invited"].includes(c.step)) return null;
    if (c.slot > 0 && ((p = c.gift) != null && p.player) && ["fund", "ready", "over", "link", "loading"].includes(c.step))
      return c.root && ue({ root: c.root, slot: c.slot, player: c.gift.player }), { mode: "open", player: c.gift.player };
    const h = H.incomingAlbum();
    if (h) return { mode: "arrive", player: h.player, from: h.from, offered: h.plays };
    const m = fe();
    return m && (c.step === "locked" || ke && c.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const J2 = (c, h, m, p, K) => `/awards/${c.id}#${new URLSearchParams({ n: String(h), a: m, ...K ? { b: K } : {}, p: String(p), s: vw(bm, h, m) })}`;
  function Z2(c) {
    const h = c.award;
    return !h || !["ready", "fund", "over", "link"].includes(c.step) ? null : h.claimTx ? Be ? "making" : null : h.state === "claimed" ? Be && h.inscription !== void 0 ? "yours" : null : h.state !== "ready" || Je || c.step === "link" && _e !== "have" ? null : _e === "making" || _e === "yours" ? "ready" : _e;
  }
  function Q2(c, h) {
    if (!M) return;
    const m = c.award, p = m != null && m.cls && ql(m.cls) ? Ri(m.cls) : null, K = c.slot === 0 ? c.listening : c.root, me = h || !m || !p || !K || m.number === void 0 ? null : Z2(c);
    if (!me || !m || !p || !K) {
      M.render(null, h);
      return;
    }
    me === "have" && c.linked && !qt && (qt = !0, l.awardRefresh());
    const Oe = typeof m.name == "string" && m.name ? m.name : null, Ue = [];
    c.error && Ue.push(F("p", c.error, "ppp-warn"));
    const pt = (tn) => {
      _e = tn, tn === "name" && (Be = !0), Lt(l.snapshot());
    };
    M.render({
      screen: me,
      tier: p,
      number: m.number,
      need: m.need ?? 0,
      player: K,
      name: m.name,
      inscription: m.inscription,
      art: me === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : J2(p, m.number, K, m.need ?? 0, Oe),
      claimLink: m.claimTx ? Br(m.claimTx) : void 0,
      status: Ue,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      main: c.main ? kt(c.main) : null,
      canLink: c.step === "link",
      linked: !!c.linked,
      copyAddress: () => Kr("award-player-address", "Copy my player’s address", () => K, "tiny", () => Lt(l.snapshot())),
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
        Je = !0;
        try {
          localStorage.setItem(le, String(Date.now()));
        } catch {
        }
        Lt(l.snapshot());
      },
      done: () => {
        Be = !1, _e = "ready", Lt(l.snapshot());
      }
    }, h);
  }
  function ex(c) {
    const h = document.querySelector("#ppp .ppp-paid");
    if (!h) return;
    const m = document.documentElement, p = c.entries.filter((Ue) => Ue.kind === "play" && !["failed", "cancelled"].includes(Ue.status)), K = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && p.length > 0;
    if (_r = K, h.hidden = !K, !K) {
      h.replaceChildren();
      return;
    }
    ho();
    const me = F("ol");
    for (const Ue of p.slice(0, bs ? wa : xi)) {
      const { title: pt, artist: tn } = hr(Ue.song, Ue), Tt = pt || `Song #${Ue.song}`, At = F("li", "", "ppp-paid__row"), Nt = F("span", "", "ppp-paid__art"), tt = vo(String(Ue.song));
      if (tt) {
        const St = document.createElement("img");
        St.src = tt, St.alt = "", St.decoding = "async", Nt.append(St);
      } else
        Nt.textContent = "♪", Nt.setAttribute("aria-hidden", "true");
      const Wt = F("span", "", "ppp-paid__t");
      if (Wt.append(F("b", Tt), F("span", [tn, Bo(Ue.created)].filter(Boolean).join(" · "))), At.append(Nt, Wt), Ue.status === "confirmed" && Ue.txid) {
        const St = Vn("Receipt", Br(Ue.txid));
        St.className = "ppp-paid__r", St.setAttribute("aria-label", `Receipt for ${Tt}`), At.append(St);
      } else At.append(F("span", Ue.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      me.append(At);
    }
    const Oe = [F("h4", "Who you have paid"), me];
    if (p.length > xi) {
      const Ue = vt(bs ? "Show fewer" : `Show more (${Math.min(p.length, wa) - xi})`, () => {
        bs = !bs, Lt(l.snapshot());
      }, "ppp-paid__more");
      Oe.push(Ue);
    }
    Oe.push(F("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), h.replaceChildren(...Oe);
  }
  let k0 = !1;
  function tx(c) {
    var Nt;
    const h = document.querySelector("#ppp .ppp-award");
    if (!h) return;
    const m = c.award, p = c.slot === 0 ? c.listening : c.root, K = m != null && m.cls && ql(m.cls) ? Ri(m.cls) : null, me = !!m && !!K && !!p && ["ready", "fund", "over"].includes(c.step) && !(m.state === "unavailable" && m.number === void 0);
    if (h.hidden = !me, !me || !m || !K || !p) {
      h.replaceChildren();
      return;
    }
    const Oe = JSON.stringify([m, p, !!c.busy]);
    if (h.getAttribute("data-sig") === Oe) return;
    h.setAttribute("data-sig", Oe);
    const Ue = (tt) => {
      const Wt = F("p", "", "ppp-award__h");
      return Wt.append(F("b", `${K.mark} Music Hero award`), F("span", tt)), Wt;
    }, pt = `No. ${String(m.number ?? 0).padStart(4, "0")}`, tn = (tt) => {
      const Wt = F("div", "", "ppp-award__art"), St = document.createElement("iframe");
      return St.src = tt, St.title = `${K.name} record`, St.setAttribute("sandbox", "allow-scripts"), St.setAttribute("loading", "lazy"), Wt.append(St), Wt;
    }, Tt = [];
    let At = null;
    if (m.state === "claimed") {
      At = F("details", "", "ppp-award__fold"), At.open = k0, At.ontoggle = () => {
        k0 = At.open;
      };
      const tt = F("summary");
      if (tt.append(Ue(`${K.name} record · ${pt}`)), At.append(tt), m.inscription !== void 0 && Tt.push(tn(`/i/${m.inscription}`)), Tt.push(F("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${K.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const Wt = F("p");
        Wt.append(Vn("Open it full screen ↗", `/i/${m.inscription}`)), Tt.push(Wt);
      }
      if (m.sendTx) {
        const Wt = F("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Wt.append(Vn("View", Br(m.sendTx))), Tt.push(Wt);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const Wt = F("details", "", "ppp-award__send"), St = document.createElement("input");
        St.type = "text", St.placeholder = "SP… address to send it to", St.autocomplete = "off", St.spellcheck = !1, St.setAttribute("aria-label", "Address to send your record to");
        const _n = vt("Send my record…", () => void l.sendAward(St.value), "");
        _n.disabled = !!c.busy, Wt.append(
          F("summary", "Send this record to someone"),
          F("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          St,
          _n
        ), Tt.push(Wt);
      }
    } else if (m.claimTx) {
      Tt.push(Ue(`${K.name} record · ${pt}`));
      const tt = F("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      tt.append(Vn("View", Br(m.claimTx))), Tt.push(tt);
    } else if (m.state === "ready") {
      Tt.push(Ue(`${K.name} record · ${pt}`));
      const tt = typeof m.name == "string" && m.name ? m.name : null, Wt = new URLSearchParams({ n: String(m.number), a: p, ...tt ? { b: tt } : {}, p: String(m.need), s: vw(bm, m.number, p) });
      Tt.push(tn(`/awards/${K.id}#${Wt}`)), Tt.push(F("p", `Your ${K.name} record is ready. You have paid artists for ${(Nt = m.need) == null ? void 0 : Nt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const St = F("div", "", "ppp-award__row");
      tt ? (Tt.push(F("p", `Its plaque will carry ${tt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), St.append(vt("Claim my record", () => {
        Be = !0, l.claimAward("auto");
      }, "primary"), vt("Use my address only", () => {
        Be = !0, l.claimAward("none");
      }, "quiet"))) : m.name === null ? (Tt.push(F("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), St.append(vt("Claim my record", () => {
        Be = !0, l.claimAward("none");
      }, "primary"), vt("Check for a name again", () => void l.awardRefresh(), "quiet"))) : (Tt.push(F("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), St.append(vt("Check for a name again", () => void l.awardRefresh(), "primary"), vt("Claim with my address only", () => void l.claimAward("none"), "quiet"))), St.querySelectorAll("button").forEach((_n) => {
        _n.disabled = !!c.busy;
      }), Tt.push(St, F("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Tt.push(Ue(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const tt = F("div", "", "ppp-award__bar"), Wt = document.createElement("i");
      Wt.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, tt.append(Wt);
      const St = m.need - m.have;
      Tt.push(tt, F("p", `${St.toLocaleString()} more ${St === 1 ? "play" : "plays"} and your ${K.name} record is yours to claim.`, "ppp-mute"));
    } else
      Tt.push(Ue(`${K.name} record · ${pt}`)), Tt.push(F("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    At ? (At.append(...Tt), h.replaceChildren(At)) : h.replaceChildren(...Tt);
  }
  function nx(c, h) {
    var Ue;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!h && (M != null && M.showing()) && ((Ue = c.award) != null && Ue.cls) && ql(c.award.cls) && (c.busy || c.armed)) {
      const pt = Ri(c.award.cls), tn = F("span", "", "ppp-skin__t");
      tn.append(F("b", `${pt.name} record · No. ${String(c.award.number ?? 0).padStart(4, "0")}`), F("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(F("span", pt.mark, "ppp-skin__art ppp-skin__art--none"), tn);
      return;
    }
    const p = !!h && (!!c.busy || c.armed);
    if (m.hidden = !p, !p || !h) {
      m.replaceChildren();
      return;
    }
    const K = Pa(h.player.cover), me = K ? F("img", "", "ppp-skin__art") : F("span", "♪", "ppp-skin__art ppp-skin__art--none");
    K && (me.src = K, me.alt = "");
    const Oe = F("span", "", "ppp-skin__t");
    Oe.append(F("b", h.player.title), F("span", h.mode === "arrive" && h.from ? `A gift from ${h.from}` : h.player.subtitle || "Your album")), m.replaceChildren(me, Oe);
  }
  function Id(c, h, m) {
    var pt, tn, Tt, At, Nt;
    const p = !!c.busy || c.armed, K = [...m];
    c.depositPending && c.arrival && K.push(Ed(c.arrival)), c.error ? K.push(F("p", c.error, c.error === Vu ? "ppp-warn" : "ppp-bad")) : c.message && !p ? K.push(F("p", c.message, "ppp-cyan")) : c.notice && K.push(F("p", c.notice, "ppp-warn")), h.mode === "open" && Rt && ((pt = c.likeFunds) != null && pt.album) && c.likeFunds.low && !c.likeFunds.pending && K.push(F("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let me = "Kept on this device with Face ID or your passkey. No app or account needed.", Oe = null, Ue = null;
    if (h.mode === "locked")
      Oe = { label: "Continue listening", run: () => {
        ke = fe(), l.unlock();
      } }, Ue = { label: "Use a different passkey", run: () => {
        ke = null, l.unlock(!0);
      } };
    else if (h.mode === "arrive")
      if (c.step === "intro" && su(dt) && dt.album === h.player.id) {
        const tt = window.XtrataRadio, Wt = Or(h.player)[0], St = dt.phase === "playing";
        Oe = { label: St && !!((Tt = (tn = tt == null ? void 0 : tt.getState) == null ? void 0 : tn.call(tt)) != null && Tt.playing) ? "Pause" : St ? "Carry on" : "Play the first song", run: () => {
          var it, Jt;
          St ? (it = tt == null ? void 0 : tt.playPause) == null || it.call(tt) : Wt && ((Jt = tt == null ? void 0 : tt.playToken) == null || Jt.call(tt, Wt.id));
        } }, Ue = { label: "Make my player and hear it all", run: () => void l.create() }, me = "The first song is free. Nothing to set up yet.";
      } else if (c.step === "intro") {
        const tt = dt.phase === "done" && dt.album === h.player.id;
        tt && !K.length && K.push(F("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Oe = { label: tt ? "Keep listening" : "Open album", run: () => void l.create() }, Ue = { label: "I've used Xtrata Music here before", run: () => void l.unlock(!0) };
      } else c.step === "locked" ? (Oe = { label: "Open album", run: () => void l.unlock() }, Ue = { label: "Use a different passkey", run: () => void l.unlock(!0) }) : c.step === "unsupported" ? K.push(F("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : K.length || K.push(F("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: h.mode,
      player: h.player,
      from: h.from,
      offered: h.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: h.mode === "arrive" && c.step === "intro" ? 1 : void 0,
      plays: h.mode === "open" ? c.balance === void 0 ? null : c.giftPlays : void 0,
      playsComing: c.depositPending,
      status: K,
      primary: Oe,
      secondary: Ue,
      hint: Oe ? me : void 0,
      asking: p,
      busy: !!c.busy,
      myPlays: As(c),
      topUps: gu,
      canMake: !!((Nt = (At = c.gate) == null ? void 0 : At.gifts) != null && Nt.admin)
    };
  }
  const Es = document.getElementById("findBox"), A0 = document.getElementById("findBody"), bc = Es && A0 ? R_(A0, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : Promise.reject(new Error("catalogue unavailable"))).then((c) => U_(c == null ? void 0 : c.tracks, (h, m) => ({ title: jm(h, Fr(m.title) ? "" : m.title), artist: Dm(h, m.artist || "") }))),
    play: (c) => {
      var h, m;
      (m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c);
    },
    current: () => {
      var h, m, p, K;
      const c = Number((K = (p = (m = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : m.call(h)) == null ? void 0 : p.nowPlaying) == null ? void 0 : K.tokenId);
      return Number.isSafeInteger(c) ? c : null;
    },
    locked: () => {
      var c;
      return !!((c = l.snapshot().albumLock) != null && c.locked);
    },
    explicit: (c) => {
      var h, m;
      return !!((m = (h = window.XtrataRadio) == null ? void 0 : h.isExplicit) != null && m.call(h, c));
    },
    liked: (c) => $0().has(c),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => L(0)
  }) : null;
  Es == null || Es.addEventListener("toggle", () => {
    Es.open && (bc == null || bc.load());
  });
  let E0 = "";
  const $0 = () => {
    var h, m, p;
    const c = (p = (m = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : m.call(h)) == null ? void 0 : p.likes;
    return new Set(Array.isArray(c) ? c.map((K) => Number(K == null ? void 0 : K.tokenId)).filter(Number.isSafeInteger) : []);
  }, I0 = () => {
    var h, m, p, K, me;
    if (!bc || !(Es != null && Es.open)) return;
    const c = `${!!((h = l.snapshot().albumLock) != null && h.locked)}|${((me = (K = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m)) == null ? void 0 : K.nowPlaying) == null ? void 0 : me.tokenId) ?? ""}|${[...$0()].sort((Oe, Ue) => Oe - Ue).join(",")}`;
    c !== E0 && (E0 = c, bc.refresh());
  }, Ld = /* @__PURE__ */ new Map();
  let L0 = !1, C0 = "";
  const T0 = () => {
    const c = window.XtrataRadio;
    return c != null && c.subscribe ? (c.subscribe((h) => {
      const m = h == null ? void 0 : h.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && Ld.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const p = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
      if (p !== C0 && (C0 = p, Ie.render(), Ct()), I0(), V) {
        const K = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
        K !== we && (we = K, Lt(l.snapshot()));
      }
      if (su(dt)) {
        const K = !!(h != null && h.playing);
        hn({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: K, at: Date.now() }), K !== L0 && (L0 = K, Lt(l.snapshot()));
      }
    }), !0) : !1;
  };
  if (!T0()) {
    const c = setInterval(() => {
      T0() && clearInterval(c);
    }, 500);
    setTimeout(() => clearInterval(c), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (c) => {
    const h = c.detail;
    if (su(dt) && hn({ kind: "listened", at: Date.now() }), h && Number.isSafeInteger(h.song) && typeof h.id == "string" && /^[0-9a-f]{32}$/.test(h.id)) {
      ho();
      const m = hr(h.song, Ld.get(h.song));
      l.onListened({ song: h.song, id: h.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void l.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || l.refresh();
  }), setInterval(() => {
    !document.hidden && (t || l.snapshot().step !== "off") && l.refresh();
  }, 15e3), l.refresh();
}
const eM = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", tM = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, nM = () => tM() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, rM = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, oM = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', q2 = class {
  constructor(e) {
    T8(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && WE(e), this.callback(id(e));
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
    var r, s, o, i, a, u, d, f, l, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (u = (a = e.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(e)) !== null && u !== void 0 ? u : e.webUrl : n === "Android" ? (f = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && f !== void 0 ? f : e.webUrl : (g = (l = this.getBrowserUrl(e)) !== null && l !== void 0 ? l : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = nM(), t = rM(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return _t("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, _t("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), _t("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, _t("div", { class: "flex flex-col space-y-[10px]" }, _t("div", { class: "flex items-center" }, _t("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), _t("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, _t("span", { class: "sr-only" }, "Close popup"), _t("img", { src: eM }))), r ? _t("p", null, "Select the wallet you want to connect to.") : _t("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && _t("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && _t("div", { class: "mt-6" }, _t("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), _t("ul", { class: "space-y-3" }, this.installedProviders.map((o) => _t("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, _t("div", { class: "aspect-square basis-9 overflow-hidden" }, _t("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), _t("div", { class: "flex-1" }, _t("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && _t("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), _t("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && _t("div", { class: "mt-6" }, r ? _t("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : _t("div", { class: "mb-5 flex justify-between" }, _t("p", { class: "text-sm font-medium" }, "Recommended wallets"), _t("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, _t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, _t("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), _t("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), _t("p", null, "What is a wallet? ", _t("span", { class: "align-text-bottom text-[9px]" }, "↗")))), _t("ul", { class: "space-y-3" }, n.map((o) => _t("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, _t("div", { class: "aspect-square basis-9 overflow-hidden" }, _t("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), _t("div", { class: "flex-1" }, _t("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && _t("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && _t("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return d8(this);
  }
};
q2.style = oM;
const sM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: q2
}, Symbol.toStringTag, { value: "Module" }));

var ax = Object.defineProperty;
var cx = (e, t, n) => t in e ? ax(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ni = (e, t, n) => cx(e, typeof t != "symbol" ? t + "" : t, n);
var Tr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Cw(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Lw(e) {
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
        var _ = {
          next: function() {
            var W = b.shift();
            return { done: W === void 0, value: W };
          }
        };
        return r.iterable && (_[Symbol.iterator] = function() {
          return _;
        }), _;
      }
      function f(b) {
        this.map = {}, b instanceof f ? b.forEach(function(_, W) {
          this.append(W, _);
        }, this) : Array.isArray(b) ? b.forEach(function(_) {
          if (_.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + _.length);
          this.append(_[0], _[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(_) {
          this.append(_, b[_]);
        }, this);
      }
      f.prototype.append = function(b, _) {
        b = a(b), _ = u(_);
        var W = this.map[b];
        this.map[b] = W ? W + ", " + _ : _;
      }, f.prototype.delete = function(b) {
        delete this.map[a(b)];
      }, f.prototype.get = function(b) {
        return b = a(b), this.has(b) ? this.map[b] : null;
      }, f.prototype.has = function(b) {
        return this.map.hasOwnProperty(a(b));
      }, f.prototype.set = function(b, _) {
        this.map[a(b)] = u(_);
      }, f.prototype.forEach = function(b, _) {
        for (var W in this.map)
          this.map.hasOwnProperty(W) && b.call(_, this.map[W], W, this);
      }, f.prototype.keys = function() {
        var b = [];
        return this.forEach(function(_, W) {
          b.push(W);
        }), d(b);
      }, f.prototype.values = function() {
        var b = [];
        return this.forEach(function(_) {
          b.push(_);
        }), d(b);
      }, f.prototype.entries = function() {
        var b = [];
        return this.forEach(function(_, W) {
          b.push([W, _]);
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
        return new Promise(function(_, W) {
          b.onload = function() {
            _(b.result);
          }, b.onerror = function() {
            W(b.error);
          };
        });
      }
      function w(b) {
        var _ = new FileReader(), W = g(_);
        return _.readAsArrayBuffer(b), W;
      }
      function k(b) {
        var _ = new FileReader(), W = g(_), z = /charset=([A-Za-z0-9_-]+)/.exec(b.type), q = z ? z[1] : "utf-8";
        return _.readAsText(b, q), W;
      }
      function S(b) {
        for (var _ = new Uint8Array(b), W = new Array(_.length), z = 0; z < _.length; z++)
          W[z] = String.fromCharCode(_[z]);
        return W.join("");
      }
      function L(b) {
        if (b.slice)
          return b.slice(0);
        var _ = new Uint8Array(b.byteLength);
        return _.set(new Uint8Array(b)), _.buffer;
      }
      function U() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && s(b) ? (this._bodyArrayBuffer = L(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = L(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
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
            return k(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(S(this._bodyArrayBuffer));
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
      function A(b) {
        var _ = b.toUpperCase();
        return D.indexOf(_) > -1 ? _ : b;
      }
      function E(b, _) {
        if (!(this instanceof E))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        _ = _ || {};
        var W = _.body;
        if (b instanceof E) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, _.headers || (this.headers = new f(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !W && b._bodyInit != null && (W = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = _.credentials || this.credentials || "same-origin", (_.headers || !this.headers) && (this.headers = new f(_.headers)), this.method = A(_.method || this.method || "GET"), this.mode = _.mode || this.mode || null, this.signal = _.signal || this.signal || function() {
          if ("AbortController" in n) {
            var J = new AbortController();
            return J.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && W)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(W), (this.method === "GET" || this.method === "HEAD") && (_.cache === "no-store" || _.cache === "no-cache")) {
          var z = /([?&])_=[^&]*/;
          if (z.test(this.url))
            this.url = this.url.replace(z, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var q = /\?/;
            this.url += (q.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      E.prototype.clone = function() {
        return new E(this, { body: this._bodyInit });
      };
      function N(b) {
        var _ = new FormData();
        return b.trim().split("&").forEach(function(W) {
          if (W) {
            var z = W.split("="), q = z.shift().replace(/\+/g, " "), J = z.join("=").replace(/\+/g, " ");
            _.append(decodeURIComponent(q), decodeURIComponent(J));
          }
        }), _;
      }
      function X(b) {
        var _ = new f(), W = b.replace(/\r?\n[\t ]+/g, " ");
        return W.split("\r").map(function(z) {
          return z.indexOf(`
`) === 0 ? z.substr(1, z.length) : z;
        }).forEach(function(z) {
          var q = z.split(":"), J = q.shift().trim();
          if (J) {
            var ye = q.join(":").trim();
            try {
              _.append(J, ye);
            } catch (Pe) {
              console.warn("Response " + Pe.message);
            }
          }
        }), _;
      }
      U.call(E.prototype);
      function re(b, _) {
        if (!(this instanceof re))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (_ || (_ = {}), this.type = "default", this.status = _.status === void 0 ? 200 : _.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = _.statusText === void 0 ? "" : "" + _.statusText, this.headers = new f(_.headers), this.url = _.url || "", this._initBody(b);
      }
      U.call(re.prototype), re.prototype.clone = function() {
        return new re(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, re.error = function() {
        var b = new re(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var R = [301, 302, 303, 307, 308];
      re.redirect = function(b, _) {
        if (R.indexOf(_) === -1)
          throw new RangeError("Invalid status code");
        return new re(null, { status: _, headers: { location: b } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(_, W) {
          this.message = _, this.name = W;
          var z = Error(_);
          this.stack = z.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function M(b, _) {
        return new Promise(function(W, z) {
          var q = new E(b, _);
          if (q.signal && q.signal.aborted)
            return z(new t.DOMException("Aborted", "AbortError"));
          var J = new XMLHttpRequest();
          function ye() {
            J.abort();
          }
          J.onload = function() {
            var $ = {
              statusText: J.statusText,
              headers: X(J.getAllResponseHeaders() || "")
            };
            q.url.indexOf("file://") === 0 && (J.status < 200 || J.status > 599) ? $.status = 200 : $.status = J.status, $.url = "responseURL" in J ? J.responseURL : $.headers.get("X-Request-URL");
            var P = "response" in J ? J.response : J.responseText;
            setTimeout(function() {
              W(new re(P, $));
            }, 0);
          }, J.onerror = function() {
            setTimeout(function() {
              z(new TypeError("Network request failed"));
            }, 0);
          }, J.ontimeout = function() {
            setTimeout(function() {
              z(new TypeError("Network request timed out"));
            }, 0);
          }, J.onabort = function() {
            setTimeout(function() {
              z(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Pe($) {
            try {
              return $ === "" && n.location.href ? n.location.href : $;
            } catch {
              return $;
            }
          }
          if (J.open(q.method, Pe(q.url), !0), q.credentials === "include" ? J.withCredentials = !0 : q.credentials === "omit" && (J.withCredentials = !1), "responseType" in J && (r.blob ? J.responseType = "blob" : r.arrayBuffer && (J.responseType = "arraybuffer")), _ && typeof _.headers == "object" && !(_.headers instanceof f || n.Headers && _.headers instanceof n.Headers)) {
            var Ue = [];
            Object.getOwnPropertyNames(_.headers).forEach(function($) {
              Ue.push(a($)), J.setRequestHeader($, u(_.headers[$]));
            }), q.headers.forEach(function($, P) {
              Ue.indexOf(P) === -1 && J.setRequestHeader(P, $);
            });
          } else
            q.headers.forEach(function($, P) {
              J.setRequestHeader(P, $);
            });
          q.signal && (q.signal.addEventListener("abort", ye), J.onreadystatechange = function() {
            J.readyState === 4 && q.signal.removeEventListener("abort", ye);
          }), J.send(typeof q._bodyInit > "u" ? null : q._bodyInit);
        });
      }
      return M.polyfill = !0, n.fetch || (n.fetch = M, n.Headers = f, n.Request = E, n.Response = re), t.Headers = f, t.Request = E, t.Response = re, t.fetch = M, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : Tr);
})();
const lx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function ux(e, t) {
  const n = {};
  return Object.assign(n, lx, t), await fetch(e, n);
}
function dx(e) {
  let t = ux, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function fx(...e) {
  const { fetchLib: t, middlewares: n } = dx(e);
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
var Ga;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Ga || (Ga = {}));
var qi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(qi || (qi = {}));
var lg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(lg || (lg = {}));
const hx = "https://api.mainnet.hiro.so", px = "https://api.testnet.hiro.so", gx = "http://localhost:3999", yx = ["mainnet", "testnet", "devnet", "mocknet"];
let qa = class {
  constructor(t) {
    this.version = qi.Mainnet, this.chainId = Ga.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === qi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? fx();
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
qa.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new lu();
    case "testnet":
      return new mx();
    case "devnet":
      return new wx();
    case "mocknet":
      return new Tw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${yx.join(", ")}`);
  }
};
qa.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : qa.fromName(e);
let lu = class extends qa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? hx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = qi.Mainnet, this.chainId = Ga.Mainnet;
  }
}, mx = class extends qa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? px,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = qi.Testnet, this.chainId = Ga.Testnet;
  }
}, Tw = class extends qa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? gx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = qi.Testnet, this.chainId = Ga.Testnet;
  }
};
const wx = Tw, Nw = "xtrata.wallet.bridge.v1", bx = (e) => typeof e == "object" && e !== null && e.protocol === Nw, Sx = (e) => bx(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", xx = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class Ac extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const ug = 12e4;
class kx {
  constructor(t) {
    Ni(this, "pending", /* @__PURE__ */ new Map());
    Ni(this, "listenTarget");
    Ni(this, "closed", !1);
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
    Ni(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !Sx(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new Ac("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new Ac("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new Ac("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = xx(), o = { protocol: Nw, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const u = setTimeout(() => {
        this.pending.delete(s), a(
          new Ac(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? ug}ms.`
          )
        );
      }, this.options.timeoutMs ?? ug);
      this.pending.set(s, { resolve: i, reject: a, timer: u }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Ac("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const vx = ["SP", "SM"], Ax = ["ST", "SN"], Ex = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return vx.includes(n) ? "mainnet" : Ax.includes(n) ? "testnet" : null;
}, $x = () => {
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
}, Ix = () => typeof window > "u" || !window.localStorage ? $x() : window.localStorage, Fd = "xtrata.v15.1.wallet.session", dg = "mainnet", xu = { isConnected: !1 }, Cx = (e) => e.address ? Ex(e.address) ?? e.network : e.network, Bw = (e) => !e.isConnected || !e.address ? { ...xu } : Cx(e) !== dg ? { ...xu } : {
  isConnected: !0,
  address: e.address,
  network: dg,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, Lx = (e) => {
  if (!e)
    return { ...xu };
  try {
    const t = JSON.parse(e);
    return Bw(t);
  } catch {
    return { ...xu };
  }
}, Tx = (e) => {
  const t = Bw(e);
  return JSON.stringify(t);
}, Nx = (e) => {
  const t = Ix();
  return {
    load: () => Lx(t.getItem(Fd)),
    save: (n) => {
      t.setItem(Fd, Tx(n));
    },
    clear: () => {
      t.removeItem(Fd);
    }
  };
}, Bx = "https://browser.blockstack.org/auth", _x = {
  "@type": "Person",
  "@context": "http://schema.org"
}, _w = ["store_write"], Mx = "blockstack-session", Px = {
  logLevel: "debug"
}, aa = {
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
Object.freeze(aa);
class dc extends Error {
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
class Hx extends dc {
  constructor(t, n = "") {
    super({ code: aa.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class fg extends dc {
  constructor(t = "") {
    super({ code: aa.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class wl extends dc {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: aa.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class hg extends dc {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: aa.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class jf extends dc {
  constructor(t) {
    super({ code: aa.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Mw extends dc {
  constructor(t) {
    super({ code: aa.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const pg = ["debug", "info", "warn", "error", "none"], Rf = {};
for (let e = 0; e < pg.length; e++) {
  const t = pg[e];
  Rf[t] = e;
}
class Ua {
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
    return Rf[Px.logLevel] <= Rf[t];
  }
}
function Ox() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function Ux() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function jd(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function Dx() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function Fx() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function jx(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Qh(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = Fx(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    Ua.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = jx(s, e.toString(), n);
    throw Ua.error(o), new Error(o);
  }
  if (r)
    return {};
}
function mi(e, t) {
  return ep(xr(e), t);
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
    return BigInt(`0x${ft(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function Rx(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function gg(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function rl(e, t = 8) {
  return (typeof e == "bigint" ? e : xr(e)).toString(16).padStart(t * 2, "0");
}
function Zu(e) {
  return parseInt(e, 16);
}
function ep(e, t = 16) {
  const n = rl(e, t);
  return tn(n);
}
function zx(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function Vx(e, t) {
  return e & BigInt(1) << t;
}
function zf(e) {
  return Xx(BigInt(`0x${ft(e)}`), BigInt(e.byteLength * 8));
}
function Xx(e, t) {
  return Vx(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const Gx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ft(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Gx[n];
  return t;
}
function tn(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = Rx(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function ca(e) {
  return new TextEncoder().encode(e);
}
function ol(e) {
  return new TextDecoder().decode(e);
}
function qx(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function Kx(e) {
  return String.fromCharCode.apply(null, e);
}
function Yx(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function yg(e) {
  if (e.some(Yx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Yo(...e) {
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
  return Yo(...e.map((t) => typeof t == "number" ? yg([t]) : t instanceof Array ? yg(t) : t));
}
function Dr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Pw = "https://api.mainnet.hiro.so", Hw = "https://api.testnet.hiro.so", Ow = "http://localhost:3999", Wx = "https://hub.blockstack.org", Jx = 33, Rd = 32;
function Zx(e) {
  if (e.length < Rd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Rd * 2), r = e.slice(2 + Rd * 2);
  return {
    recoveryId: Zu(t),
    r: n,
    s: r
  };
}
function tp(e) {
  const t = typeof e == "string" ? tn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function Qx(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function ek(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function tk(e, t) {
  return e[t];
}
function nk(e, t, n = 0) {
  return e[n] = t, e;
}
function rk(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Ki(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const ok = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function sk(e, t) {
  const n = {};
  return Object.assign(n, ok, t), await fetch(e, n);
}
function ik(e) {
  let t = sk, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function ak(...e) {
  const { fetchLib: t, middlewares: n } = ik(e);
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
class Uw {
  constructor(t = _w.slice(), n = ((a) => (a = Qh("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = Bx) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Vf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function ck(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Dw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function lk(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Vf(e.outputLen), Vf(e.blockLen);
}
function uk(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function dk(e, t) {
  Dw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Oi = {
  number: Vf,
  bool: ck,
  bytes: Dw,
  hash: lk,
  exists: uk,
  output: dk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const zd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Ho = (e, t) => e << 32 - t | e >>> t, fk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!fk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function hk(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function np(e) {
  if (typeof e == "string" && (e = hk(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Fw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function la(e) {
  const t = (r) => e().update(np(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let jw = class extends Fw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Oi.hash(t);
    const r = np(n);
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
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = a, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Qu = (e, t, n) => new jw(e, t).update(n).digest();
Qu.create = (e, t) => new jw(e, t);
function pk(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let rp = class extends Fw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = zd(this.buffer);
  }
  update(t) {
    Oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = np(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = zd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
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
    pk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = zd(t), u = this.outputLen;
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
const gk = (e, t, n) => e & t ^ ~e & n, yk = (e, t, n) => e & t ^ e & n ^ t & n, mk = new Uint32Array([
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
]), Ns = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Bs = new Uint32Array(64);
let Rw = class extends rp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ns[0] | 0, this.B = Ns[1] | 0, this.C = Ns[2] | 0, this.D = Ns[3] | 0, this.E = Ns[4] | 0, this.F = Ns[5] | 0, this.G = Ns[6] | 0, this.H = Ns[7] | 0;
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
      Bs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Bs[l - 15], w = Bs[l - 2], k = Ho(g, 7) ^ Ho(g, 18) ^ g >>> 3, S = Ho(w, 17) ^ Ho(w, 19) ^ w >>> 10;
      Bs[l] = S + Bs[l - 7] + k + Bs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Ho(a, 6) ^ Ho(a, 11) ^ Ho(a, 25), w = f + g + gk(a, u, d) + mk[l] + Bs[l] | 0, S = (Ho(r, 2) ^ Ho(r, 13) ^ Ho(r, 22)) + yk(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Bs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, wk = class extends Rw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ka = la(() => new Rw());
la(() => new wk());
const bk = {}, zw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bk
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Qt = BigInt(0), An = BigInt(1), ai = BigInt(2), Pc = BigInt(3), mg = BigInt(8), un = Object.freeze({
  a: Qt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: An,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), wg = (e, t) => (e + t / ai) / t, bl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = un, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -An * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = wg(o * e, t), u = wg(-r * e, t);
    let d = Ke(e - a * n - u * s, t), f = Ke(-a * r - u * o, t);
    const l = d > i, g = f > i;
    if (l && (d = t - d), g && (f = t - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: l, k1: d, k2neg: g, k2: f };
  }
}, Io = 32, Yi = 32, Vw = 32, ku = Io + 1, vu = 2 * Io + 1;
function bg(e) {
  const { a: t, b: n } = un, r = Ke(e * e), s = Ke(r * e);
  return Ke(s + t * e + n);
}
const Sl = un.a === Qt;
class op extends Error {
  constructor(t) {
    super(t);
  }
}
function Sg(e) {
  if (!(e instanceof rn))
    throw new TypeError("JacobianPoint expected");
}
class rn {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof zt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(zt.ZERO) ? rn.ZERO : new rn(t.x, t.y, An);
  }
  static toAffineBatch(t) {
    const n = Ak(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return rn.toAffineBatch(t).map(rn.fromAffine);
  }
  equals(t) {
    Sg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, u = Ke(s * s), d = Ke(a * a), f = Ke(n * d), l = Ke(o * u), g = Ke(Ke(r * a) * d), w = Ke(Ke(i * s) * u);
    return f === l && g === w;
  }
  negate() {
    return new rn(this.x, Ke(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = Ke(t * t), o = Ke(n * n), i = Ke(o * o), a = t + o, u = Ke(ai * (Ke(a * a) - s - i)), d = Ke(Pc * s), f = Ke(d * d), l = Ke(f - ai * u), g = Ke(d * (u - l) - mg * i), w = Ke(ai * n * r);
    return new rn(l, g, w);
  }
  add(t) {
    Sg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === Qt || i === Qt)
      return this;
    if (n === Qt || r === Qt)
      return t;
    const u = Ke(s * s), d = Ke(a * a), f = Ke(n * d), l = Ke(o * u), g = Ke(Ke(r * a) * d), w = Ke(Ke(i * s) * u), k = Ke(l - f), S = Ke(w - g);
    if (k === Qt)
      return S === Qt ? this.double() : rn.ZERO;
    const L = Ke(k * k), U = Ke(k * L), D = Ke(f * L), A = Ke(S * S - U - ai * D), E = Ke(S * (D - A) - g * U), N = Ke(s * a * k);
    return new rn(A, E, N);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = rn.ZERO;
    if (typeof t == "bigint" && t === Qt)
      return n;
    let r = vg(t);
    if (r === An)
      return this;
    if (!Sl) {
      let l = n, g = this;
      for (; r > Qt; )
        r & An && (l = l.add(g)), g = g.double(), r >>= An;
      return l;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = bl.splitScalar(r), u = n, d = n, f = this;
    for (; o > Qt || a > Qt; )
      o & An && (u = u.add(f)), a & An && (d = d.add(f)), f = f.double(), o >>= An, a >>= An;
    return s && (u = u.negate()), i && (d = d.negate()), d = new rn(Ke(d.x * bl.beta), d.y, d.z), u.add(d);
  }
  precomputeWindow(t) {
    const n = Sl ? 128 / t + 1 : 256 / t + 1, r = [];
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
    !n && this.equals(rn.BASE) && (n = zt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Xf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = rn.normalizeZ(s), Xf.set(n, s)));
    let o = rn.ZERO, i = rn.BASE;
    const a = 1 + (Sl ? 128 / r : 256 / r), u = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, l = BigInt(r);
    for (let g = 0; g < a; g++) {
      const w = g * u;
      let k = Number(t & d);
      t >>= l, k > u && (k -= f, t += An);
      const S = w, L = w + Math.abs(k) - 1, U = g % 2 !== 0, D = k < 0;
      k === 0 ? i = i.add(xl(U, s[S])) : o = o.add(xl(D, s[L]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = vg(t), s, o;
    if (Sl) {
      const { k1neg: i, k1: a, k2neg: u, k2: d } = bl.splitScalar(r);
      let { p: f, f: l } = this.wNAF(a, n), { p: g, f: w } = this.wNAF(d, n);
      f = xl(i, f), g = xl(u, g), g = new rn(Ke(g.x * bl.beta), g.y, g.z), s = f.add(g), o = l.add(w);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return rn.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(rn.ZERO);
    t == null && (t = o ? mg : fc(s));
    const i = t, a = Ke(i * i), u = Ke(a * i), d = Ke(n * a), f = Ke(r * u), l = Ke(s * i);
    if (o)
      return zt.ZERO;
    if (l !== An)
      throw new Error("invZ was invalid");
    return new zt(d, f);
  }
}
rn.BASE = new rn(un.Gx, un.Gy, An);
rn.ZERO = new rn(Qt, An, Qt);
function xl(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Xf = /* @__PURE__ */ new WeakMap();
class zt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Xf.delete(this);
  }
  hasEvenY() {
    return this.y % ai === Qt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Qr(n ? t : t.subarray(1));
    if (!uu(r))
      throw new Error("Point is not on curve");
    const s = bg(r);
    let o = vk(s);
    const i = (o & An) === An;
    n ? i && (o = Ke(-o)) : (t[0] & 1) === 1 !== i && (o = Ke(-o));
    const a = new zt(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Qr(t.subarray(1, Io + 1)), r = Qr(t.subarray(Io + 1, Io * 2 + 1)), s = new zt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Wo(t), r = n.length, s = n[0];
    if (r === Io)
      return this.fromCompressedHex(n);
    if (r === ku && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === vu && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${ku} compressed bytes or ${vu} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return zt.BASE.multiply(Wi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = qw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = sp(Wo(t)), { n: a } = un, u = r === 2 || r === 3 ? s + a : s, d = fc(u, a), f = Ke(-i * d, a), l = Ke(o * d, a), g = r & 1 ? "03" : "02", w = zt.fromHex(g + di(u)), k = zt.BASE.multiplyAndAddUnsafe(w, f, l);
    if (!k)
      throw new Error("Cannot recover signature: point at infinify");
    return k.assertValidity(), k;
  }
  toRawBytes(t = !1) {
    return fi(this.toHex(t));
  }
  toHex(t = !1) {
    const n = di(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${di(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!uu(n) || !uu(r))
      throw new Error(t);
    const s = Ke(r * r), o = bg(n);
    if (Ke(s - o) !== Qt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new zt(this.x, Ke(-this.y));
  }
  double() {
    return rn.fromAffine(this).double().toAffine();
  }
  add(t) {
    return rn.fromAffine(this).add(rn.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return rn.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = rn.fromAffine(this), o = n === Qt || n === An || this !== zt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = rn.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(rn.ZERO) ? void 0 : a.toAffine();
  }
}
zt.BASE = new zt(un.Gx, un.Gy);
zt.ZERO = new zt(Qt, Qt);
function xg(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function kg(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Ya(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Qr(n), left: e.subarray(t + 2) };
}
function Sk(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${Ya(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = kg(e.subarray(2)), { data: r, left: s } = kg(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Ya(s)}`);
  return { r: t, s: r };
}
class Zr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Ya(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Zr(Au(s.slice(0, 64)), Au(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Sk(n ? t : fi(t));
    return new Zr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Ja(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ja(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = un.n >> An;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Zr(this.r, Ke(-this.s, un.n)) : this;
  }
  toDERRawBytes() {
    return fi(this.toDERHex());
  }
  toDERHex() {
    const t = xg(Ec(this.s)), n = xg(Ec(this.r)), r = t.length / 2, s = n.length / 2, o = Ec(r), i = Ec(s);
    return `30${Ec(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return fi(this.toCompactHex());
  }
  toCompactHex() {
    return di(this.r) + di(this.s);
  }
}
function si(...e) {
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
const xk = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ya(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += xk[e[n]];
  return t;
}
const kk = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function di(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(Qt <= e && e < kk))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function Wa(e) {
  const t = fi(di(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function Ec(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function Au(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function fi(e) {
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
function Qr(e) {
  return Au(Ya(e));
}
function Wo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : fi(e);
}
function vg(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && Ja(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Ke(e, t = un.P) {
  const n = e % t;
  return n >= Qt ? n : t + n;
}
function oo(e, t) {
  const { P: n } = un;
  let r = e;
  for (; t-- > Qt; )
    r *= r, r %= n;
  return r;
}
function vk(e) {
  const { P: t } = un, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), u = e * e * e % t, d = u * u * e % t, f = oo(d, Pc) * d % t, l = oo(f, Pc) * d % t, g = oo(l, ai) * u % t, w = oo(g, r) * g % t, k = oo(w, s) * w % t, S = oo(k, i) * k % t, L = oo(S, a) * S % t, U = oo(L, i) * k % t, D = oo(U, Pc) * d % t, A = oo(D, o) * w % t, E = oo(A, n) * u % t, N = oo(E, ai);
  if (N * N % t !== e)
    throw new Error("Cannot find square root");
  return N;
}
function fc(e, t = un.P) {
  if (e === Qt || t <= Qt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = Ke(e, t), r = t, s = Qt, o = An;
  for (; n !== Qt; ) {
    const a = r / n, u = r % n, d = s - o * a;
    r = n, n = u, s = o, o = d;
  }
  if (r !== An)
    throw new Error("invert: does not exist");
  return Ke(s, t);
}
function Ak(e, t = un.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === Qt ? o : (n[a] = o, Ke(o * i, t)), An), s = fc(r, t);
  return e.reduceRight((o, i, a) => i === Qt ? o : (n[a] = Ke(o * n[a], t), Ke(o * i, t)), s), n;
}
function Ek(e) {
  const t = e.length * 8 - Yi * 8, n = Qr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function sp(e, t = !1) {
  const n = Ek(e);
  if (t)
    return n;
  const { n: r } = un;
  return n >= r ? n - r : n;
}
let Va, Hc;
class Xw {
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
    return Hc(this.k, ...t);
  }
  checkSync() {
    if (typeof Hc != "function")
      throw new op("hmacSha256Sync needs to be set");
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
    return si(...n);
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
    return si(...n);
  }
}
function Ja(e) {
  return Qt < e && e < un.n;
}
function uu(e) {
  return Qt < e && e < un.P;
}
function Gw(e, t, n, r = !0) {
  const { n: s } = un, o = sp(e, !0);
  if (!Ja(o))
    return;
  const i = fc(o, s), a = zt.BASE.multiply(o), u = Ke(a.x, s);
  if (u === Qt)
    return;
  const d = Ke(i * Ke(t + n * u, s), s);
  if (d === Qt)
    return;
  let f = new Zr(u, d), l = (a.x === f.r ? 0 : 2) | Number(a.y & An);
  return r && f.hasHighS() && (f = f.normalizeS(), l ^= 1), { sig: f, recovery: l };
}
function Wi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * Yi)
      throw new Error("Expected 32 bytes of private key");
    t = Au(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== Yi)
      throw new Error("Expected 32 bytes of private key");
    t = Qr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ja(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function ip(e) {
  return e instanceof zt ? (e.assertValidity(), e) : zt.fromHex(e);
}
function qw(e) {
  if (e instanceof Zr)
    return e.assertValidity(), e;
  try {
    return Zr.fromDER(e);
  } catch {
    return Zr.fromCompact(e);
  }
}
function sl(e, t = !1) {
  return zt.fromPrivateKey(e).toRawBytes(t);
}
function $k(e, t, n, r = !1) {
  return zt.fromSignature(e, t, n).toRawBytes(r);
}
function Ag(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === ku || r === vu : n ? r === ku * 2 || r === vu * 2 : e instanceof zt;
}
function ap(e, t, n = !1) {
  if (Ag(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!Ag(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = ip(t);
  return r.assertValidity(), r.multiply(Wi(e)).toRawBytes(n);
}
function Kw(e) {
  const t = e.length > Io ? e.slice(0, Io) : e;
  return Qr(t);
}
function Ik(e) {
  const t = Kw(e), n = Ke(t, un.n);
  return Yw(n < Qt ? t : n);
}
function Yw(e) {
  return Wa(e);
}
function Ww(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Wo(e), s = Wi(t), o = [Yw(s), Ik(r)];
  if (n != null) {
    n === !0 && (n = Dn.randomBytes(Io));
    const u = Wo(n);
    if (u.length !== Io)
      throw new Error(`sign: Expected ${Io} bytes of extra data`);
    o.push(u);
  }
  const i = si(...o), a = Kw(r);
  return { seed: i, m: a, d: s };
}
function Jw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Ck(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Ww(e, t, n.extraEntropy), i = new Xw(Vw, Yi);
  await i.reseed(r);
  let a;
  for (; !(a = Gw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return Jw(a, n);
}
function ed(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Ww(e, t, n.extraEntropy), i = new Xw(Vw, Yi);
  i.reseedSync(r);
  let a;
  for (; !(a = Gw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return Jw(a, n);
}
const Lk = { strict: !0 };
function Tk(e, t, n, r = Lk) {
  let s;
  try {
    s = qw(e), t = Wo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = sp(t);
  let u;
  try {
    u = ip(n);
  } catch {
    return !1;
  }
  const { n: d } = un, f = fc(i, d), l = Ke(a * f, d), g = Ke(o * f, d), w = zt.BASE.multiplyAndAddUnsafe(u, l, g);
  return w ? Ke(w.x, d) === o : !1;
}
function Eu(e) {
  return Ke(Qr(e), un.n);
}
class Za {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Wo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Qr(n.subarray(0, 32)), s = Qr(n.subarray(32, 64));
    return new Za(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!uu(t) || !Ja(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return di(this.r) + di(this.s);
  }
  toRawBytes() {
    return fi(this.toHex());
  }
}
function Nk(e) {
  return zt.fromPrivateKey(e).toRawX();
}
class Zw {
  constructor(t, n, r = Dn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Wo(t);
    const { x: s, scalar: o } = this.getScalar(Wi(n));
    if (this.px = s, this.d = o, this.rand = Wo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = zt.fromPrivateKey(t), r = n.hasEvenY() ? t : un.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return Wa(t ^ Qr(n));
  }
  finalizeNonce(t) {
    const n = Ke(Qr(t), un.n);
    if (n === Qt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new Za(t.x, Ke(n + r * s, un.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHash, i = this.initNonce(n, await o(ri.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(await o(ri.nonce, i, r, t)), f = Eu(await o(ri.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return await tb(l, t, r) || this.error(), l;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHashSync, i = this.initNonce(n, o(ri.aux, s)), { R: a, rx: u, k: d } = this.finalizeNonce(o(ri.nonce, i, r, t)), f = Eu(o(ri.challenge, u, r, t)), l = this.finalizeSig(a, d, f, n);
    return nb(l, t, r) || this.error(), l;
  }
}
async function Bk(e, t, n) {
  return new Zw(e, t, n).calc();
}
function _k(e, t, n) {
  return new Zw(e, t, n).calcSync();
}
function Qw(e, t, n) {
  const r = e instanceof Za, s = r ? e : Za.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Wo(t),
    P: ip(n)
  };
}
function eb(e, t, n, r) {
  const s = zt.BASE.multiplyAndAddUnsafe(t, Wi(n), Ke(-r, un.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function tb(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Qw(e, t, n), a = Eu(await Dn.taggedHash(ri.challenge, Wa(r), i.toRawX(), o));
    return eb(r, i, s, a);
  } catch {
    return !1;
  }
}
function nb(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Qw(e, t, n), a = Eu(Dn.taggedHashSync(ri.challenge, Wa(r), i.toRawX(), o));
    return eb(r, i, s, a);
  } catch (r) {
    if (r instanceof op)
      throw r;
    return !1;
  }
}
const Mk = {
  Signature: Za,
  getPublicKey: Nk,
  sign: Bk,
  verify: tb,
  signSync: _k,
  verifySync: nb
};
zt.BASE._setWindowSize(8);
const Rr = {
  node: zw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, ri = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, kl = {}, Dn = {
  bytesToHex: Ya,
  hexToBytes: fi,
  concatBytes: si,
  mod: Ke,
  invert: fc,
  isValidPrivateKey(e) {
    try {
      return Wi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Wa,
  _normalizePrivateKey: Wi,
  hashToPrivateKey: (e) => {
    e = Wo(e);
    const t = Yi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Ke(Qr(e), un.n - An) + An;
    return Wa(n);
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
  randomPrivateKey: () => Dn.hashToPrivateKey(Dn.randomBytes(Yi + 8)),
  precompute(e = 8, t = zt.BASE) {
    const n = t === zt.BASE ? t : new zt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(Pc), n;
  },
  sha256: async (...e) => {
    if (Rr.web) {
      const t = await Rr.web.subtle.digest("SHA-256", si(...e));
      return new Uint8Array(t);
    } else if (Rr.node) {
      const { createHash: t } = Rr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Rr.web) {
      const n = await Rr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = si(...t), s = await Rr.web.subtle.sign("HMAC", n, r);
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
    let n = kl[e];
    if (n === void 0) {
      const r = await Dn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = si(r, r), kl[e] = n;
    }
    return Dn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof Va != "function")
      throw new op("sha256Sync is undefined, you need to set it");
    let n = kl[e];
    if (n === void 0) {
      const r = Va(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = si(r, r), kl[e] = n;
    }
    return Va(n, ...t);
  },
  _JacobianPoint: rn
};
Object.defineProperties(Dn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Va;
    },
    set(e) {
      Va || (Va = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Hc;
    },
    set(e) {
      Hc || (Hc = e);
    }
  }
});
const Pk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: un,
  Point: zt,
  Signature: Zr,
  getPublicKey: sl,
  getSharedSecret: ap,
  recoverPublicKey: $k,
  schnorr: Mk,
  sign: Ck,
  signSync: ed,
  utils: Dn,
  verify: Tk
}, Symbol.toStringTag, { value: "Module" }));
var il = {};
il.byteLength = Fk;
var Hk = il.toByteArray = Rk, Ok = il.fromByteArray = Xk, zo = [], io = [], Uk = typeof Uint8Array < "u" ? Uint8Array : Array, Vd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Ca = 0, Dk = Vd.length; Ca < Dk; ++Ca)
  zo[Ca] = Vd[Ca], io[Vd.charCodeAt(Ca)] = Ca;
io[45] = 62;
io[95] = 63;
function rb(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Fk(e) {
  var t = rb(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function jk(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Rk(e) {
  var t, n = rb(e), r = n[0], s = n[1], o = new Uk(jk(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, u;
  for (u = 0; u < a; u += 4)
    t = io[e.charCodeAt(u)] << 18 | io[e.charCodeAt(u + 1)] << 12 | io[e.charCodeAt(u + 2)] << 6 | io[e.charCodeAt(u + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = io[e.charCodeAt(u)] << 2 | io[e.charCodeAt(u + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = io[e.charCodeAt(u)] << 10 | io[e.charCodeAt(u + 1)] << 4 | io[e.charCodeAt(u + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function zk(e) {
  return zo[e >> 18 & 63] + zo[e >> 12 & 63] + zo[e >> 6 & 63] + zo[e & 63];
}
function Vk(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(zk(r));
  return s.join("");
}
function Xk(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Vk(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    zo[t >> 2] + zo[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    zo[t >> 10] + zo[t >> 4 & 63] + zo[t << 2 & 63] + "="
  )), s.join("");
}
function Gk() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const qk = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Kk() {
  if (Gk())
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
    throw new Error(qk);
  }
}
class Yk {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(Yo(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(Yo(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class Wk {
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
async function ob() {
  const e = await Kk();
  return e.name === "subtleCrypto" ? new Wk(e.lib) : new Yk(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Jk(e) {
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
    for (var k = 0, S = 0, L = 0, U = w.length; L !== U && w[L] === 0; )
      L++, k++;
    for (var D = (U - L) * d + 1 >>> 0, A = new Uint8Array(D); L !== U; ) {
      for (var E = w[L], N = 0, X = D - 1; (E !== 0 || N < S) && X !== -1; X--, N++)
        E += 256 * A[X] >>> 0, A[X] = E % i >>> 0, E = E / i >>> 0;
      if (E !== 0)
        throw new Error("Non-zero carry");
      S = N, L++;
    }
    for (var re = D - S; re !== D && A[re] === 0; )
      re++;
    for (var R = a.repeat(k); re < D; ++re)
      R += e.charAt(A[re]);
    return R;
  }
  function l(w) {
    if (typeof w != "string")
      throw new TypeError("Expected String");
    if (w.length === 0)
      return new Uint8Array();
    for (var k = 0, S = 0, L = 0; w[k] === a; )
      S++, k++;
    for (var U = (w.length - k) * u + 1 >>> 0, D = new Uint8Array(U); w[k]; ) {
      var A = w.charCodeAt(k);
      if (A > 255)
        return;
      var E = t[A];
      if (E === 255)
        return;
      for (var N = 0, X = U - 1; (E !== 0 || N < L) && X !== -1; X--, N++)
        E += i * D[X] >>> 0, D[X] = E % 256 >>> 0, E = E / 256 >>> 0;
      if (E !== 0)
        throw new Error("Non-zero carry");
      L = N, k++;
    }
    for (var re = U - L; re !== U && D[re] === 0; )
      re++;
    for (var R = new Uint8Array(S + (U - re)), M = S; re !== U; )
      R[M++] = D[re++];
    return R;
  }
  function g(w) {
    var k = l(w);
    if (k)
      return k;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: l,
    decode: g
  };
}
var sb = Jk;
const Zk = sb, Qk = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var ev = Zk(Qk);
const tv = /* @__PURE__ */ Cw(ev), nv = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), ib = Uint8Array.from({ length: 16 }, (e, t) => t), rv = ib.map((e) => (9 * e + 5) % 16);
let cp = [ib], lp = [rv];
for (let e = 0; e < 4; e++)
  for (let t of [cp, lp])
    t.push(t[e].map((n) => nv[n]));
const ab = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), ov = cp.map((e, t) => e.map((n) => ab[t][n])), sv = lp.map((e, t) => e.map((n) => ab[t][n])), iv = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), av = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), vl = (e, t) => e << t | e >>> 32 - t;
function Eg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Al = new Uint32Array(16);
let cv = class extends rp {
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
      Al[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const k = 4 - w, S = iv[w], L = av[w], U = cp[w], D = lp[w], A = ov[w], E = sv[w];
      for (let N = 0; N < 16; N++) {
        const X = vl(r + Eg(w, o, a, d) + Al[U[N]] + S, A[N]) + l | 0;
        r = l, l = d, d = vl(a, 10) | 0, a = o, o = X;
      }
      for (let N = 0; N < 16; N++) {
        const X = vl(s + Eg(k, i, u, f) + Al[D[N]] + L, E[N]) + g | 0;
        s = g, g = f, f = vl(u, 10) | 0, u = i, i = X;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Al.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const lv = la(() => new cv());
function uv(e) {
  return lv(e);
}
const El = BigInt(2 ** 32 - 1), Gf = BigInt(32);
function cb(e, t = !1) {
  return t ? { h: Number(e & El), l: Number(e >> Gf & El) } : { h: Number(e >> Gf & El) | 0, l: Number(e & El) | 0 };
}
function dv(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = cb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const fv = (e, t) => BigInt(e >>> 0) << Gf | BigInt(t >>> 0), hv = (e, t, n) => e >>> n, pv = (e, t, n) => e << 32 - n | t >>> n, gv = (e, t, n) => e >>> n | t << 32 - n, yv = (e, t, n) => e << 32 - n | t >>> n, mv = (e, t, n) => e << 64 - n | t >>> n - 32, wv = (e, t, n) => e >>> n - 32 | t << 64 - n, bv = (e, t) => t, Sv = (e, t) => e, xv = (e, t, n) => e << n | t >>> 32 - n, kv = (e, t, n) => t << n | e >>> 32 - n, vv = (e, t, n) => t << n - 32 | e >>> 64 - n, Av = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Ev(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const $v = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Iv = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Cv = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Lv = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, Tv = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Nv = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, _t = {
  fromBig: cb,
  split: dv,
  toBig: fv,
  shrSH: hv,
  shrSL: pv,
  rotrSH: gv,
  rotrSL: yv,
  rotrBH: mv,
  rotrBL: wv,
  rotr32H: bv,
  rotr32L: Sv,
  rotlSH: xv,
  rotlSL: kv,
  rotlBH: vv,
  rotlBL: Av,
  add: Ev,
  add3L: $v,
  add3H: Iv,
  add4L: Cv,
  add4H: Lv,
  add5H: Nv,
  add5L: Tv
}, [Bv, _v] = _t.split([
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
].map((e) => BigInt(e))), _s = new Uint32Array(80), Ms = new Uint32Array(80);
let td = class extends rp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: k, Hh: S, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      _s[A] = t.getUint32(n), Ms[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = _s[A - 15] | 0, N = Ms[A - 15] | 0, X = _t.rotrSH(E, N, 1) ^ _t.rotrSH(E, N, 8) ^ _t.shrSH(E, N, 7), re = _t.rotrSL(E, N, 1) ^ _t.rotrSL(E, N, 8) ^ _t.shrSL(E, N, 7), R = _s[A - 2] | 0, M = Ms[A - 2] | 0, b = _t.rotrSH(R, M, 19) ^ _t.rotrBH(R, M, 61) ^ _t.shrSH(R, M, 6), _ = _t.rotrSL(R, M, 19) ^ _t.rotrBL(R, M, 61) ^ _t.shrSL(R, M, 6), W = _t.add4L(re, _, Ms[A - 7], Ms[A - 16]), z = _t.add4H(W, X, b, _s[A - 7], _s[A - 16]);
      _s[A] = z | 0, Ms[A] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: k, Gh: S, Gl: L, Hh: U, Hl: D } = this;
    for (let A = 0; A < 80; A++) {
      const E = _t.rotrSH(l, g, 14) ^ _t.rotrSH(l, g, 18) ^ _t.rotrBH(l, g, 41), N = _t.rotrSL(l, g, 14) ^ _t.rotrSL(l, g, 18) ^ _t.rotrBL(l, g, 41), X = l & w ^ ~l & S, re = g & k ^ ~g & L, R = _t.add5L(D, N, re, _v[A], Ms[A]), M = _t.add5H(R, U, E, X, Bv[A], _s[A]), b = R | 0, _ = _t.rotrSH(r, s, 28) ^ _t.rotrBH(r, s, 34) ^ _t.rotrBH(r, s, 39), W = _t.rotrSL(r, s, 28) ^ _t.rotrBL(r, s, 34) ^ _t.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, q = s & i ^ s & u ^ i & u;
      U = S | 0, D = L | 0, S = w | 0, L = k | 0, w = l | 0, k = g | 0, { h: l, l: g } = _t.add(d | 0, f | 0, M | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = _t.add3L(b, W, q);
      r = _t.add3H(J, M, _, z), s = J | 0;
    }
    ({ h: r, l: s } = _t.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = _t.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = _t.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = _t.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = _t.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: k } = _t.add(this.Fh | 0, this.Fl | 0, w | 0, k | 0), { h: S, l: L } = _t.add(this.Gh | 0, this.Gl | 0, S | 0, L | 0), { h: U, l: D } = _t.add(this.Hh | 0, this.Hl | 0, U | 0, D | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, k, S, L, U, D);
  }
  roundClean() {
    _s.fill(0), Ms.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Mv = class extends td {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Pv = class extends td {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Hv = class extends td {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Ov = la(() => new td());
la(() => new Mv());
la(() => new Pv());
la(() => new Hv());
function lb(e) {
  return Ka(e);
}
function Uv(e) {
  return Ov(e);
}
const Dv = 0;
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Qu.create(Ka, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Fv() {
  return ft(Dn.randomPrivateKey());
}
function jv(e) {
  const t = Ka(Ka(e));
  return tv.encode(Yo(e, t).slice(0, e.length + 4));
}
function Rv(e, t) {
  return jv(Yo(new Uint8Array([e]), t.slice(0, 20)));
}
function ub(e, t = Dv) {
  const n = typeof e == "string" ? tn(e) : e, r = uv(lb(n));
  return Rv(t, r);
}
function db(e) {
  const t = tp(e);
  return ft(sl(t.slice(0, 32), !0));
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Qu.create(Ka, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var $u;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})($u || ($u = {}));
async function zv(e, t, n) {
  return await (await ob()).encrypt("aes-256-cbc", t, e, n);
}
async function Vv(e, t, n) {
  return await (await ob()).decrypt("aes-256-cbc", t, e, n);
}
function fb(e, t) {
  return Qu(Ka, e, t);
}
function Xv(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function hb(e) {
  const t = Uv(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function Gv(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function qv(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: $u.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: $u.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !Gv(e))
    return t;
  try {
    return zt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Kv(e, t, n, r) {
  const s = qv(e);
  if (!s.result)
    throw s;
  const o = Dn.randomPrivateKey(), i = sl(o, !0);
  let a = ap(o, e, !0);
  a = a.slice(1);
  const u = hb(a), d = Dn.randomBytes(16), f = await zv(d, u.encryptionKey, t), l = Yo(d, i, f), g = fb(u.hmacKey, l);
  let w;
  if (!r || r === "hex")
    w = ft(f);
  else if (r === "base64")
    w = Ok(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const k = {
    iv: ft(d),
    ephemeralPK: ft(i),
    cipherText: w,
    mac: ft(g),
    wasString: n
  };
  return r && r !== "hex" && (k.cipherTextEncoding = r), k;
}
async function pb(e, t) {
  if (!t.ephemeralPK)
    throw new hg("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = ap(e, n, !0);
  r = r.slice(1);
  const s = hb(r), o = tn(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = tn(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Hk(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = Yo(o, tn(n), i), u = fb(s.hmacKey, a), d = tn(t.mac);
  if (!Xv(d, u))
    throw new hg("Decryption failed: failure in MAC check");
  const f = await Vv(o, s.encryptionKey, i);
  return t.wasString ? ol(f) : f;
}
function Yv(e, t) {
  const n = typeof t == "string" ? ca(t) : t, r = db(e), s = lb(n), o = ed(s, e);
  return {
    signature: ft(o),
    publicKey: r
  };
}
async function Wv(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = db(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? ca(e) : e, i = await Kv(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const u = Yv(r, a), d = {
      signature: u.signature,
      publicKey: u.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function Jv(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return pb(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var dr = {}, Qa = {}, Ir = {};
Object.defineProperty(Ir, "__esModule", { value: !0 });
Ir.decode = Ir.encode = Ir.unescape = Ir.escape = Ir.pad = void 0;
const gb = il;
function up(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
Ir.pad = up;
function yb(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
Ir.escape = yb;
function mb(e) {
  return up(e).replace(/-/g, "+").replace(/_/g, "/");
}
Ir.unescape = mb;
function Zv(e) {
  return yb((0, gb.fromByteArray)(new TextEncoder().encode(e)));
}
Ir.encode = Zv;
function Qv(e) {
  return new TextDecoder().decode((0, gb.toByteArray)(up(mb(e))));
}
Ir.decode = Qv;
var nd = {}, rd = {}, wb = {}, ws = {}, od = {};
Object.defineProperty(od, "__esModule", { value: !0 });
od.crypto = void 0;
od.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = u, e.u32 = d, e.clean = f, e.createView = l, e.rotr = g, e.rotl = w, e.byteSwap = k, e.byteSwap32 = S, e.bytesToHex = D, e.hexToBytes = N, e.asyncLoop = re, e.utf8ToBytes = R, e.bytesToUtf8 = M, e.toBytes = b, e.kdfInputToBytes = _, e.concatBytes = W, e.checkOpts = z, e.createHasher = J, e.createOptHasher = ye, e.createXOFer = Pe, e.randomBytes = Ue;
  const t = od;
  function n($) {
    return $ instanceof Uint8Array || ArrayBuffer.isView($) && $.constructor.name === "Uint8Array";
  }
  function r($) {
    if (!Number.isSafeInteger($) || $ < 0)
      throw new Error("positive integer expected, got " + $);
  }
  function s($, ...P) {
    if (!n($))
      throw new Error("Uint8Array expected");
    if (P.length > 0 && !P.includes($.length))
      throw new Error("Uint8Array expected of length " + P + ", got length=" + $.length);
  }
  function o($) {
    if (typeof $ != "function" || typeof $.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r($.outputLen), r($.blockLen);
  }
  function i($, P = !0) {
    if ($.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (P && $.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a($, P) {
    s($);
    const ce = P.outputLen;
    if ($.length < ce)
      throw new Error("digestInto() expects output buffer of length at least " + ce);
  }
  function u($) {
    return new Uint8Array($.buffer, $.byteOffset, $.byteLength);
  }
  function d($) {
    return new Uint32Array($.buffer, $.byteOffset, Math.floor($.byteLength / 4));
  }
  function f(...$) {
    for (let P = 0; P < $.length; P++)
      $[P].fill(0);
  }
  function l($) {
    return new DataView($.buffer, $.byteOffset, $.byteLength);
  }
  function g($, P) {
    return $ << 32 - P | $ >>> P;
  }
  function w($, P) {
    return $ << P | $ >>> 32 - P >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function k($) {
    return $ << 24 & 4278190080 | $ << 8 & 16711680 | $ >>> 8 & 65280 | $ >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? ($) => $ : ($) => k($), e.byteSwapIfBE = e.swap8IfBE;
  function S($) {
    for (let P = 0; P < $.length; P++)
      $[P] = k($[P]);
    return $;
  }
  e.swap32IfBE = e.isLE ? ($) => $ : S;
  const L = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", U = /* @__PURE__ */ Array.from({ length: 256 }, ($, P) => P.toString(16).padStart(2, "0"));
  function D($) {
    if (s($), L)
      return $.toHex();
    let P = "";
    for (let ce = 0; ce < $.length; ce++)
      P += U[$[ce]];
    return P;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function E($) {
    if ($ >= A._0 && $ <= A._9)
      return $ - A._0;
    if ($ >= A.A && $ <= A.F)
      return $ - (A.A - 10);
    if ($ >= A.a && $ <= A.f)
      return $ - (A.a - 10);
  }
  function N($) {
    if (typeof $ != "string")
      throw new Error("hex string expected, got " + typeof $);
    if (L)
      return Uint8Array.fromHex($);
    const P = $.length, ce = P / 2;
    if (P % 2)
      throw new Error("hex string expected, got unpadded hex of length " + P);
    const Ie = new Uint8Array(ce);
    for (let Ne = 0, et = 0; Ne < ce; Ne++, et += 2) {
      const Xt = E($.charCodeAt(et)), tt = E($.charCodeAt(et + 1));
      if (Xt === void 0 || tt === void 0) {
        const ke = $[et] + $[et + 1];
        throw new Error('hex string expected, got non-hex character "' + ke + '" at index ' + et);
      }
      Ie[Ne] = Xt * 16 + tt;
    }
    return Ie;
  }
  const X = async () => {
  };
  e.nextTick = X;
  async function re($, P, ce) {
    let Ie = Date.now();
    for (let Ne = 0; Ne < $; Ne++) {
      ce(Ne);
      const et = Date.now() - Ie;
      et >= 0 && et < P || (await (0, e.nextTick)(), Ie += et);
    }
  }
  function R($) {
    if (typeof $ != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode($));
  }
  function M($) {
    return new TextDecoder().decode($);
  }
  function b($) {
    return typeof $ == "string" && ($ = R($)), s($), $;
  }
  function _($) {
    return typeof $ == "string" && ($ = R($)), s($), $;
  }
  function W(...$) {
    let P = 0;
    for (let Ie = 0; Ie < $.length; Ie++) {
      const Ne = $[Ie];
      s(Ne), P += Ne.length;
    }
    const ce = new Uint8Array(P);
    for (let Ie = 0, Ne = 0; Ie < $.length; Ie++) {
      const et = $[Ie];
      ce.set(et, Ne), Ne += et.length;
    }
    return ce;
  }
  function z($, P) {
    if (P !== void 0 && {}.toString.call(P) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign($, P);
  }
  class q {
  }
  e.Hash = q;
  function J($) {
    const P = (Ie) => $().update(b(Ie)).digest(), ce = $();
    return P.outputLen = ce.outputLen, P.blockLen = ce.blockLen, P.create = () => $(), P;
  }
  function ye($) {
    const P = (Ie, Ne) => $(Ne).update(b(Ie)).digest(), ce = $({});
    return P.outputLen = ce.outputLen, P.blockLen = ce.blockLen, P.create = (Ie) => $(Ie), P;
  }
  function Pe($) {
    const P = (Ie, Ne) => $(Ne).update(b(Ie)).digest(), ce = $({});
    return P.outputLen = ce.outputLen, P.blockLen = ce.blockLen, P.create = (Ie) => $(Ie), P;
  }
  e.wrapConstructor = J, e.wrapConstructorWithOpts = ye, e.wrapXOFConstructorWithOpts = Pe;
  function Ue($ = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array($));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes($));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(ws);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = ws;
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
})(wb);
var Wr = {}, gn = {}, Cr = {};
Object.defineProperty(Cr, "__esModule", { value: !0 });
Cr.SHA512_IV = Cr.SHA384_IV = Cr.SHA224_IV = Cr.SHA256_IV = Cr.HashMD = void 0;
Cr.setBigUint64 = bb;
Cr.Chi = eA;
Cr.Maj = tA;
const Oo = ws;
function bb(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function eA(e, t, n) {
  return e & t ^ ~e & n;
}
function tA(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let nA = class extends Oo.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, Oo.createView)(this.buffer);
  }
  update(t) {
    (0, Oo.aexists)(this), t = (0, Oo.toBytes)(t), (0, Oo.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = (0, Oo.createView)(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, Oo.aexists)(this), (0, Oo.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Oo.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    bb(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, Oo.createView)(t), u = this.outputLen;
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
Cr.HashMD = nA;
Cr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
Cr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
Cr.SHA384_IV = Uint32Array.from([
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
Cr.SHA512_IV = Uint32Array.from([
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
var At = {};
Object.defineProperty(At, "__esModule", { value: !0 });
At.toBig = At.shrSL = At.shrSH = At.rotrSL = At.rotrSH = At.rotrBL = At.rotrBH = At.rotr32L = At.rotr32H = At.rotlSL = At.rotlSH = At.rotlBL = At.rotlBH = At.add5L = At.add5H = At.add4L = At.add4H = At.add3L = At.add3H = void 0;
At.add = Mb;
At.fromBig = dp;
At.split = Sb;
const $l = /* @__PURE__ */ BigInt(2 ** 32 - 1), qf = /* @__PURE__ */ BigInt(32);
function dp(e, t = !1) {
  return t ? { h: Number(e & $l), l: Number(e >> qf & $l) } : { h: Number(e >> qf & $l) | 0, l: Number(e & $l) | 0 };
}
function Sb(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = dp(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const xb = (e, t) => BigInt(e >>> 0) << qf | BigInt(t >>> 0);
At.toBig = xb;
const kb = (e, t, n) => e >>> n;
At.shrSH = kb;
const vb = (e, t, n) => e << 32 - n | t >>> n;
At.shrSL = vb;
const Ab = (e, t, n) => e >>> n | t << 32 - n;
At.rotrSH = Ab;
const Eb = (e, t, n) => e << 32 - n | t >>> n;
At.rotrSL = Eb;
const $b = (e, t, n) => e << 64 - n | t >>> n - 32;
At.rotrBH = $b;
const Ib = (e, t, n) => e >>> n - 32 | t << 64 - n;
At.rotrBL = Ib;
const Cb = (e, t) => t;
At.rotr32H = Cb;
const Lb = (e, t) => e;
At.rotr32L = Lb;
const Tb = (e, t, n) => e << n | t >>> 32 - n;
At.rotlSH = Tb;
const Nb = (e, t, n) => t << n | e >>> 32 - n;
At.rotlSL = Nb;
const Bb = (e, t, n) => t << n - 32 | e >>> 64 - n;
At.rotlBH = Bb;
const _b = (e, t, n) => e << n - 32 | t >>> 64 - n;
At.rotlBL = _b;
function Mb(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Pb = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
At.add3L = Pb;
const Hb = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
At.add3H = Hb;
const Ob = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
At.add4L = Ob;
const Ub = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
At.add4H = Ub;
const Db = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
At.add5L = Db;
const Fb = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
At.add5H = Fb;
const rA = {
  fromBig: dp,
  split: Sb,
  toBig: xb,
  shrSH: kb,
  shrSL: vb,
  rotrSH: Ab,
  rotrSL: Eb,
  rotrBH: $b,
  rotrBL: Ib,
  rotr32H: Cb,
  rotr32L: Lb,
  rotlSH: Tb,
  rotlSL: Nb,
  rotlBH: Bb,
  rotlBL: _b,
  add: Mb,
  add3L: Pb,
  add3H: Hb,
  add4L: Ob,
  add4H: Ub,
  add5H: Fb,
  add5L: Db
};
At.default = rA;
Object.defineProperty(gn, "__esModule", { value: !0 });
gn.sha512_224 = gn.sha512_256 = gn.sha384 = gn.sha512 = gn.sha224 = gn.sha256 = gn.SHA512_256 = gn.SHA512_224 = gn.SHA384 = gn.SHA512 = gn.SHA224 = gn.SHA256 = void 0;
const dt = Cr, Mt = At, Xn = ws, oA = /* @__PURE__ */ Uint32Array.from([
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
]), Ps = /* @__PURE__ */ new Uint32Array(64);
let fp = class extends dt.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = dt.SHA256_IV[0] | 0, this.B = dt.SHA256_IV[1] | 0, this.C = dt.SHA256_IV[2] | 0, this.D = dt.SHA256_IV[3] | 0, this.E = dt.SHA256_IV[4] | 0, this.F = dt.SHA256_IV[5] | 0, this.G = dt.SHA256_IV[6] | 0, this.H = dt.SHA256_IV[7] | 0;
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
      Ps[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ps[l - 15], w = Ps[l - 2], k = (0, Xn.rotr)(g, 7) ^ (0, Xn.rotr)(g, 18) ^ g >>> 3, S = (0, Xn.rotr)(w, 17) ^ (0, Xn.rotr)(w, 19) ^ w >>> 10;
      Ps[l] = S + Ps[l - 7] + k + Ps[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = (0, Xn.rotr)(a, 6) ^ (0, Xn.rotr)(a, 11) ^ (0, Xn.rotr)(a, 25), w = f + g + (0, dt.Chi)(a, u, d) + oA[l] + Ps[l] | 0, S = ((0, Xn.rotr)(r, 2) ^ (0, Xn.rotr)(r, 13) ^ (0, Xn.rotr)(r, 22)) + (0, dt.Maj)(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    (0, Xn.clean)(Ps);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Xn.clean)(this.buffer);
  }
};
gn.SHA256 = fp;
let jb = class extends fp {
  constructor() {
    super(28), this.A = dt.SHA224_IV[0] | 0, this.B = dt.SHA224_IV[1] | 0, this.C = dt.SHA224_IV[2] | 0, this.D = dt.SHA224_IV[3] | 0, this.E = dt.SHA224_IV[4] | 0, this.F = dt.SHA224_IV[5] | 0, this.G = dt.SHA224_IV[6] | 0, this.H = dt.SHA224_IV[7] | 0;
  }
};
gn.SHA224 = jb;
const Rb = Mt.split([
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
].map((e) => BigInt(e))), sA = Rb[0], iA = Rb[1], Hs = /* @__PURE__ */ new Uint32Array(80), Os = /* @__PURE__ */ new Uint32Array(80);
let al = class extends dt.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = dt.SHA512_IV[0] | 0, this.Al = dt.SHA512_IV[1] | 0, this.Bh = dt.SHA512_IV[2] | 0, this.Bl = dt.SHA512_IV[3] | 0, this.Ch = dt.SHA512_IV[4] | 0, this.Cl = dt.SHA512_IV[5] | 0, this.Dh = dt.SHA512_IV[6] | 0, this.Dl = dt.SHA512_IV[7] | 0, this.Eh = dt.SHA512_IV[8] | 0, this.El = dt.SHA512_IV[9] | 0, this.Fh = dt.SHA512_IV[10] | 0, this.Fl = dt.SHA512_IV[11] | 0, this.Gh = dt.SHA512_IV[12] | 0, this.Gl = dt.SHA512_IV[13] | 0, this.Hh = dt.SHA512_IV[14] | 0, this.Hl = dt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: k, Hh: S, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Hs[A] = t.getUint32(n), Os[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Hs[A - 15] | 0, N = Os[A - 15] | 0, X = Mt.rotrSH(E, N, 1) ^ Mt.rotrSH(E, N, 8) ^ Mt.shrSH(E, N, 7), re = Mt.rotrSL(E, N, 1) ^ Mt.rotrSL(E, N, 8) ^ Mt.shrSL(E, N, 7), R = Hs[A - 2] | 0, M = Os[A - 2] | 0, b = Mt.rotrSH(R, M, 19) ^ Mt.rotrBH(R, M, 61) ^ Mt.shrSH(R, M, 6), _ = Mt.rotrSL(R, M, 19) ^ Mt.rotrBL(R, M, 61) ^ Mt.shrSL(R, M, 6), W = Mt.add4L(re, _, Os[A - 7], Os[A - 16]), z = Mt.add4H(W, X, b, Hs[A - 7], Hs[A - 16]);
      Hs[A] = z | 0, Os[A] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: k, Gh: S, Gl: L, Hh: U, Hl: D } = this;
    for (let A = 0; A < 80; A++) {
      const E = Mt.rotrSH(l, g, 14) ^ Mt.rotrSH(l, g, 18) ^ Mt.rotrBH(l, g, 41), N = Mt.rotrSL(l, g, 14) ^ Mt.rotrSL(l, g, 18) ^ Mt.rotrBL(l, g, 41), X = l & w ^ ~l & S, re = g & k ^ ~g & L, R = Mt.add5L(D, N, re, iA[A], Os[A]), M = Mt.add5H(R, U, E, X, sA[A], Hs[A]), b = R | 0, _ = Mt.rotrSH(r, s, 28) ^ Mt.rotrBH(r, s, 34) ^ Mt.rotrBH(r, s, 39), W = Mt.rotrSL(r, s, 28) ^ Mt.rotrBL(r, s, 34) ^ Mt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, q = s & i ^ s & u ^ i & u;
      U = S | 0, D = L | 0, S = w | 0, L = k | 0, w = l | 0, k = g | 0, { h: l, l: g } = Mt.add(d | 0, f | 0, M | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Mt.add3L(b, W, q);
      r = Mt.add3H(J, M, _, z), s = J | 0;
    }
    ({ h: r, l: s } = Mt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Mt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Mt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Mt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Mt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: k } = Mt.add(this.Fh | 0, this.Fl | 0, w | 0, k | 0), { h: S, l: L } = Mt.add(this.Gh | 0, this.Gl | 0, S | 0, L | 0), { h: U, l: D } = Mt.add(this.Hh | 0, this.Hl | 0, U | 0, D | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, k, S, L, U, D);
  }
  roundClean() {
    (0, Xn.clean)(Hs, Os);
  }
  destroy() {
    (0, Xn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
gn.SHA512 = al;
let zb = class extends al {
  constructor() {
    super(48), this.Ah = dt.SHA384_IV[0] | 0, this.Al = dt.SHA384_IV[1] | 0, this.Bh = dt.SHA384_IV[2] | 0, this.Bl = dt.SHA384_IV[3] | 0, this.Ch = dt.SHA384_IV[4] | 0, this.Cl = dt.SHA384_IV[5] | 0, this.Dh = dt.SHA384_IV[6] | 0, this.Dl = dt.SHA384_IV[7] | 0, this.Eh = dt.SHA384_IV[8] | 0, this.El = dt.SHA384_IV[9] | 0, this.Fh = dt.SHA384_IV[10] | 0, this.Fl = dt.SHA384_IV[11] | 0, this.Gh = dt.SHA384_IV[12] | 0, this.Gl = dt.SHA384_IV[13] | 0, this.Hh = dt.SHA384_IV[14] | 0, this.Hl = dt.SHA384_IV[15] | 0;
  }
};
gn.SHA384 = zb;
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
let Vb = class extends al {
  constructor() {
    super(28), this.Ah = gr[0] | 0, this.Al = gr[1] | 0, this.Bh = gr[2] | 0, this.Bl = gr[3] | 0, this.Ch = gr[4] | 0, this.Cl = gr[5] | 0, this.Dh = gr[6] | 0, this.Dl = gr[7] | 0, this.Eh = gr[8] | 0, this.El = gr[9] | 0, this.Fh = gr[10] | 0, this.Fl = gr[11] | 0, this.Gh = gr[12] | 0, this.Gl = gr[13] | 0, this.Hh = gr[14] | 0, this.Hl = gr[15] | 0;
  }
};
gn.SHA512_224 = Vb;
let Xb = class extends al {
  constructor() {
    super(32), this.Ah = yr[0] | 0, this.Al = yr[1] | 0, this.Bh = yr[2] | 0, this.Bl = yr[3] | 0, this.Ch = yr[4] | 0, this.Cl = yr[5] | 0, this.Dh = yr[6] | 0, this.Dl = yr[7] | 0, this.Eh = yr[8] | 0, this.El = yr[9] | 0, this.Fh = yr[10] | 0, this.Fl = yr[11] | 0, this.Gh = yr[12] | 0, this.Gl = yr[13] | 0, this.Hh = yr[14] | 0, this.Hl = yr[15] | 0;
  }
};
gn.SHA512_256 = Xb;
gn.sha256 = (0, Xn.createHasher)(() => new fp());
gn.sha224 = (0, Xn.createHasher)(() => new jb());
gn.sha512 = (0, Xn.createHasher)(() => new al());
gn.sha384 = (0, Xn.createHasher)(() => new zb());
gn.sha512_256 = (0, Xn.createHasher)(() => new Xb());
gn.sha512_224 = (0, Xn.createHasher)(() => new Vb());
Object.defineProperty(Wr, "__esModule", { value: !0 });
Wr.sha224 = Wr.SHA224 = Wr.sha256 = Wr.SHA256 = void 0;
const sd = gn;
Wr.SHA256 = sd.SHA256;
Wr.sha256 = sd.sha256;
Wr.SHA224 = sd.SHA224;
Wr.sha224 = sd.sha224;
const aA = /* @__PURE__ */ Lw(Pk);
var ec = {};
Object.defineProperty(ec, "__esModule", { value: !0 });
ec.joseToDer = ec.derToJose = void 0;
const Gb = il, qb = Ir;
function Xd(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const cA = {
  ES256: Xd(256),
  ES384: Xd(384),
  ES512: Xd(521)
};
function Kb(e) {
  const t = cA[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const Iu = 128, Yb = 0, lA = 32, uA = 16, dA = 2, Wb = uA | lA | Yb << 6, Cu = dA | Yb << 6;
function Jb(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, Gb.toByteArray)((0, qb.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function fA(e, t) {
  const n = Jb(e), r = Kb(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Wb)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Iu | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Cu)
    throw new Error('Could not find expected "int" for "r"');
  const u = n[i++];
  if (o - i - 2 < u)
    throw new Error(`"r" specified length of "${u}", only "${o - i - 2}" available`);
  if (s < u)
    throw new Error(`"r" specified length of "${u}", max of "${s}" is acceptable`);
  const d = i;
  if (i += u, n[i++] !== Cu)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const l = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - u, w = r - f, k = new Uint8Array(g + u + w + f);
  for (i = 0; i < g; ++i)
    k[i] = 0;
  k.set(n.subarray(d + Math.max(-g, 0), d + u), i), i = r;
  for (const S = i; i < S + w; ++i)
    k[i] = 0;
  return k.set(n.subarray(l + Math.max(-w, 0), l + f), i), (0, qb.escape)((0, Gb.fromByteArray)(k));
}
ec.derToJose = fA;
function $g(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= Iu && --r, r;
}
function hA(e, t) {
  e = Jb(e);
  const n = Kb(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = $g(e, 0, n), o = $g(e, n, e.length), i = n - s, a = n - o, u = 2 + i + 1 + 1 + a, d = u < Iu, f = new Uint8Array((d ? 2 : 3) + u);
  let l = 0;
  return f[l++] = Wb, d ? f[l++] = u : (f[l++] = Iu | 1, f[l++] = u & 255), f[l++] = Cu, f[l++] = i, s < 0 ? (f[l++] = 0, f.set(e.subarray(0, n), l), l += n) : (f.set(e.subarray(s, n), l), l += n - s), f[l++] = Cu, f[l++] = a, o < 0 ? (f[l++] = 0, f.set(e.subarray(n), l)) : f.set(e.subarray(n + o), l), f;
}
ec.joseToDer = hA;
var gs = {};
Object.defineProperty(gs, "__esModule", { value: !0 });
gs.InvalidTokenError = gs.MissingParametersError = void 0;
class pA extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
gs.MissingParametersError = pA;
class gA extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
gs.InvalidTokenError = gA;
Object.defineProperty(rd, "__esModule", { value: !0 });
rd.SECP256K1Client = void 0;
const yA = wb, mA = Wr, du = aA, Ig = ec, Cg = gs, Lg = ws;
du.utils.hmacSha256Sync = (e, ...t) => {
  const n = yA.hmac.create(mA.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Zb {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, Lg.bytesToHex)(du.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new Cg.MissingParametersError("a signing input hash and private key are all required");
    const s = du.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Lg.bytesToHex)(s);
    if (r === "jose")
      return (0, Ig.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, Ig.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new Cg.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return du.verify(n, t, r, { strict: !1 });
  }
}
rd.SECP256K1Client = Zb;
Zb.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = rd;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(nd);
var Ji = {};
const wA = /* @__PURE__ */ Lw(zw);
var bA = Tr && Tr.__awaiter || function(e, t, n, r) {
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
Object.defineProperty(Ji, "__esModule", { value: !0 });
Ji.hashSha256Async = Ji.hashSha256 = void 0;
const SA = Wr;
function Qb(e) {
  return (0, SA.sha256)(e);
}
Ji.hashSha256 = Qb;
function xA(e) {
  return bA(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = wA;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Qb(e));
    }
  });
}
Ji.hashSha256Async = xA;
var kA = Tr && Tr.__awaiter || function(e, t, n, r) {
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
Object.defineProperty(Qa, "__esModule", { value: !0 });
Qa.TokenSigner = Qa.createUnsecuredToken = void 0;
const Kf = Ir, Tg = nd, vA = gs, Ng = Ji;
function Yf(e, t) {
  const n = [], r = Kf.encode(JSON.stringify(t));
  n.push(r);
  const s = Kf.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function AA(e) {
  return Yf(e, { typ: "JWT", alg: "none" }) + ".";
}
Qa.createUnsecuredToken = AA;
class EA {
  constructor(t, n) {
    if (!(t && n))
      throw new vA.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !Tg.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Tg.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = Yf(t, s), i = (0, Ng.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return kA(this, void 0, void 0, function* () {
      const s = this.header(r), o = Yf(t, s), i = yield (0, Ng.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Kf.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Qa.TokenSigner = EA;
var id = {};
Object.defineProperty(id, "__esModule", { value: !0 });
id.TokenVerifier = void 0;
const $A = Ir, Bg = nd, IA = gs, Il = Ji;
class CA {
  constructor(t, n) {
    if (!(t && n))
      throw new IA.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !Bg.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = Bg.cryptoClients[t], this.rawPublicKey = n;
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
      return (0, Il.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Il.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), $A.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
      const u = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, u, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Il.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Il.hashSha256)(r);
      return o(i);
    }
  }
}
id.TokenVerifier = CA;
var ad = {};
Object.defineProperty(ad, "__esModule", { value: !0 });
ad.decodeToken = void 0;
const Cl = Ir;
function LA(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(Cl.decode(t[0])), r = JSON.parse(Cl.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = Cl.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(Cl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
ad.decodeToken = LA;
(function(e) {
  var t = Tr && Tr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = Tr && Tr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Qa, e), n(id, e), n(ad, e), n(gs, e), n(nd, e);
})(dr);
function TA(e) {
  return `did:btc-addr:${e}`;
}
function NA(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new fg("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new fg('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function e1(e) {
  if (e)
    return NA(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const BA = "1.4.0";
function _A() {
  return Fv();
}
function MA(e, t, n, r = _w.slice(), s, o = Ox().getTime(), i = {}) {
  const a = (w) => {
    const k = Qh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${w}=undefined])`
    });
    return k == null ? void 0 : k.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const u = Object.assign({}, i, {
    jti: Dx(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: BA,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = dr.SECP256K1Client.derivePublicKey(e);
  u.public_keys = [d];
  const f = ub(d);
  return u.iss = TA(f), new dr.TokenSigner("ES256k", e).sign(u);
}
async function _g(e, t) {
  const n = ol(tn(t)), r = JSON.parse(n), s = await pb(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function PA(e) {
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
function HA(e) {
  const t = dr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = e1(t.iss);
  if (n.length === 1) {
    if (ub(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function OA(e) {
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
function UA(e) {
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
function DA(e) {
  const t = [
    UA(e),
    OA(e),
    PA(e),
    HA(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const Mg = "1.0.0";
class hi {
  constructor(t) {
    this.version = Mg, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== Mg)
      throw new jf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new hi(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class t1 {
  constructor(t) {
    if (t) {
      const n = new hi(t);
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
class Pg extends t1 {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new hi({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Mw("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new hi({})), !0;
  }
}
class Hg extends t1 {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = Mx, !localStorage.getItem(this.key)) {
      const r = new hi({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Mw("No session data was found in localStorage");
    const n = JSON.parse(t);
    return hi.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new hi({})), !0;
  }
}
var Gc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Gc || (Gc = {}));
var Lu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Lu || (Lu = {}));
Gc.Mainnet;
var hs;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(hs || (hs = {}));
var Xo;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Xo || (Xo = {}));
hs.Mainnet;
const n1 = {
  chainId: Gc.Mainnet,
  transactionVersion: hs.Mainnet,
  peerNetworkId: Lu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Xo.MainnetSingleSig,
    multiSig: Xo.MainnetMultiSig
  },
  client: { baseUrl: Pw }
}, Wf = {
  chainId: Gc.Testnet,
  transactionVersion: hs.Testnet,
  peerNetworkId: Lu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Xo.TestnetSingleSig,
    multiSig: Xo.TestnetMultiSig
  },
  client: { baseUrl: Hw }
}, fu = {
  ...Wf,
  addressVersion: { ...Wf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Ow }
}, FA = {
  ...fu,
  addressVersion: { ...fu.addressVersion },
  client: { ...fu.client }
};
function jA(e) {
  switch (e) {
    case "mainnet":
      return n1;
    case "testnet":
      return Wf;
    case "devnet":
      return fu;
    case "mocknet":
      return FA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function r1(e) {
  return typeof e == "string" ? jA(e) : e;
}
var Og;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Og || (Og = {}));
var Ug;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Ug || (Ug = {}));
var xo;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(xo || (xo = {}));
const Gd = ["onChainOnly", "offChainOnly", "any"];
Gd[0] + "", xo.OnChainOnly, Gd[1] + "", xo.OffChainOnly, Gd[2] + "", xo.Any, xo.OnChainOnly + "", xo.OnChainOnly, xo.OffChainOnly + "", xo.OffChainOnly, xo.Any + "", xo.Any;
var Dg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Dg || (Dg = {}));
var Fg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Fg || (Fg = {}));
var jg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(jg || (jg = {}));
var ds;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ds || (ds = {}));
var Rg;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Rg || (Rg = {}));
var zg;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(zg || (zg = {}));
var Vg;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Vg || (Vg = {}));
var Xg;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Xg || (Xg = {}));
var Gg;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Gg || (Gg = {}));
var qg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(qg || (qg = {}));
var Kg;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Kg || (Kg = {}));
var Yg;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Yg || (Yg = {}));
var Wg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(Wg || (Wg = {}));
function Jf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function RA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function o1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function zA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Jf(e.outputLen), Jf(e.blockLen);
}
function VA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function XA(e, t) {
  o1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ui = {
  number: Jf,
  bool: RA,
  bytes: o1,
  hash: zA,
  exists: VA,
  output: XA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const qd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Uo = (e, t) => e << 32 - t | e >>> t, GA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!GA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function qA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function hp(e) {
  if (typeof e == "string" && (e = qA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let s1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ua(e) {
  const t = (r) => e().update(hp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let i1 = class extends s1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ui.hash(t);
    const r = hp(n);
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
const a1 = (e, t, n) => new i1(e, t).update(n).digest();
a1.create = (e, t) => new i1(e, t);
function KA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let pp = class extends s1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = qd(this.buffer);
  }
  update(t) {
    Ui.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = hp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = qd(t);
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
    KA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = qd(t), u = this.outputLen;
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
const YA = (e, t, n) => e & t ^ ~e & n, WA = (e, t, n) => e & t ^ e & n ^ t & n, JA = new Uint32Array([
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
]), Us = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ds = new Uint32Array(64);
let c1 = class extends pp {
  constructor() {
    super(64, 32, 8, !1), this.A = Us[0] | 0, this.B = Us[1] | 0, this.C = Us[2] | 0, this.D = Us[3] | 0, this.E = Us[4] | 0, this.F = Us[5] | 0, this.G = Us[6] | 0, this.H = Us[7] | 0;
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
      Ds[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ds[l - 15], w = Ds[l - 2], k = Uo(g, 7) ^ Uo(g, 18) ^ g >>> 3, S = Uo(w, 17) ^ Uo(w, 19) ^ w >>> 10;
      Ds[l] = S + Ds[l - 7] + k + Ds[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Uo(a, 6) ^ Uo(a, 11) ^ Uo(a, 25), w = f + g + YA(a, u, d) + JA[l] + Ds[l] | 0, S = (Uo(r, 2) ^ Uo(r, 13) ^ Uo(r, 22)) + WA(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Ds.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, ZA = class extends c1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const l1 = ua(() => new c1());
ua(() => new ZA());
var da = {}, gp = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = ws;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let u = [], d = 0;
    for (let w = i.length - 1; w >= 0; w--)
      if (d < 4) {
        const k = n.indexOf(i[w]) >> d;
        let S = 0;
        w !== 0 && (S = n.indexOf(i[w - 1]));
        const L = 1 + d, U = S % (1 << L) << 5 - L, D = e.c32[k + U];
        d = L, u.unshift(D);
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
      for (let k = 0; k < w; k++)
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
    for (let S = i.length - 1; S >= 0; S--) {
      g === 4 && (f.unshift(n[l]), g = 0, l = 0);
      const U = (e.c32.indexOf(i[S]) << g) + l, D = n[U % 16];
      if (g += 1, l = U >> 4, l > 1 << g)
        throw new Error("Panic error in decoding.");
      f.unshift(D);
    }
    f.unshift(n[l]), f.length % 2 === 1 && f.unshift("0");
    let w = 0;
    for (let S = 0; S < f.length && f[S] === "0"; S++)
      w++;
    f = f.slice(w - w % 2);
    let k = f.join("");
    for (let S = 0; S < d; S++)
      k = `00${k}`;
    if (a) {
      const S = a * 2 - k.length;
      for (let L = 0; L < S; L += 2)
        k = `00${k}`;
    }
    return k;
  }
  e.c32decode = o;
})(gp);
var Zi = {};
Object.defineProperty(Zi, "__esModule", { value: !0 });
Zi.c32checkDecode = Zi.c32checkEncode = void 0;
const Jg = Wr, Zg = ws, Oc = gp;
function u1(e) {
  const t = (0, Jg.sha256)((0, Jg.sha256)((0, Zg.hexToBytes)(e)));
  return (0, Zg.bytesToHex)(t.slice(0, 4));
}
function QA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = u1(`${n}${t}`), s = (0, Oc.c32encode)(`${t}${r}`);
  return `${Oc.c32[e]}${s}`;
}
Zi.c32checkEncode = QA;
function eE(e) {
  e = (0, Oc.c32normalize)(e);
  const t = (0, Oc.c32decode)(e.slice(1)), n = e[0], r = Oc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), u1(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Zi.c32checkDecode = eE;
var d1 = {}, tc = {};
Object.defineProperty(tc, "__esModule", { value: !0 });
tc.decode = tc.encode = void 0;
const Tu = Wr, Qg = ws, f1 = sb, h1 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function tE(e, t = "00") {
  const n = typeof e == "string" ? (0, Qg.hexToBytes)(e) : e, r = typeof t == "string" ? (0, Qg.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Tu.sha256)((0, Tu.sha256)(new Uint8Array([...r, ...n])));
  return f1(h1).encode([...r, ...n, ...s.slice(0, 4)]);
}
tc.encode = tE;
function nE(e) {
  const t = f1(h1).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, Tu.sha256)((0, Tu.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
tc.decode = nE;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Zi, n = tc, r = ws;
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
    const g = n.decode(f), w = (0, r.bytesToHex)(g.data), k = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let S;
    return l < 0 ? (S = k, s[k] !== void 0 && (S = s[k])) : S = l, i(S, w);
  }
  e.b58ToC32 = u;
  function d(f, l = -1) {
    const g = a(f), w = g[0], k = g[1];
    let S;
    l < 0 ? (S = w, o[w] !== void 0 && (S = o[w])) : S = l;
    let L = S.toString(16);
    return L.length === 1 && (L = `0${L}`), n.encode(k, L);
  }
  e.c32ToB58 = d;
})(d1);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = gp;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Zi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = d1;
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
})(da);
function rE(e, t) {
  switch (t = r1(t ?? n1), e) {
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
const oE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), p1 = Uint8Array.from({ length: 16 }, (e, t) => t), sE = p1.map((e) => (9 * e + 5) % 16);
let yp = [p1], mp = [sE];
for (let e = 0; e < 4; e++)
  for (let t of [yp, mp])
    t.push(t[e].map((n) => oE[n]));
const g1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), iE = yp.map((e, t) => e.map((n) => g1[t][n])), aE = mp.map((e, t) => e.map((n) => g1[t][n])), cE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), lE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ll = (e, t) => e << t | e >>> 32 - t;
function ey(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Tl = new Uint32Array(16);
let uE = class extends pp {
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
      const k = 4 - w, S = cE[w], L = lE[w], U = yp[w], D = mp[w], A = iE[w], E = aE[w];
      for (let N = 0; N < 16; N++) {
        const X = Ll(r + ey(w, o, a, d) + Tl[U[N]] + S, A[N]) + l | 0;
        r = l, l = d, d = Ll(a, 10) | 0, a = o, o = X;
      }
      for (let N = 0; N < 16; N++) {
        const X = Ll(s + ey(k, i, u, f) + Tl[D[N]] + L, E[N]) + g | 0;
        s = g, g = f, f = Ll(u, 10) | 0, u = i, i = X;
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
const dE = ua(() => new uE()), Nl = BigInt(2 ** 32 - 1), Zf = BigInt(32);
function y1(e, t = !1) {
  return t ? { h: Number(e & Nl), l: Number(e >> Zf & Nl) } : { h: Number(e >> Zf & Nl) | 0, l: Number(e & Nl) | 0 };
}
function fE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = y1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const hE = (e, t) => BigInt(e >>> 0) << Zf | BigInt(t >>> 0), pE = (e, t, n) => e >>> n, gE = (e, t, n) => e << 32 - n | t >>> n, yE = (e, t, n) => e >>> n | t << 32 - n, mE = (e, t, n) => e << 32 - n | t >>> n, wE = (e, t, n) => e << 64 - n | t >>> n - 32, bE = (e, t, n) => e >>> n - 32 | t << 64 - n, SE = (e, t) => t, xE = (e, t) => e, kE = (e, t, n) => e << n | t >>> 32 - n, vE = (e, t, n) => t << n | e >>> 32 - n, AE = (e, t, n) => t << n - 32 | e >>> 64 - n, EE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function $E(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const IE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), CE = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, LE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), TE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, NE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), BE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Pt = {
  fromBig: y1,
  split: fE,
  toBig: hE,
  shrSH: pE,
  shrSL: gE,
  rotrSH: yE,
  rotrSL: mE,
  rotrBH: wE,
  rotrBL: bE,
  rotr32H: SE,
  rotr32L: xE,
  rotlSH: kE,
  rotlSL: vE,
  rotlBH: AE,
  rotlBL: EE,
  add: $E,
  add3L: IE,
  add3H: CE,
  add4L: LE,
  add4H: TE,
  add5H: BE,
  add5L: NE
}, [_E, ME] = Pt.split([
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
].map((e) => BigInt(e))), Fs = new Uint32Array(80), js = new Uint32Array(80);
let cd = class extends pp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: k, Hh: S, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Fs[A] = t.getUint32(n), js[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Fs[A - 15] | 0, N = js[A - 15] | 0, X = Pt.rotrSH(E, N, 1) ^ Pt.rotrSH(E, N, 8) ^ Pt.shrSH(E, N, 7), re = Pt.rotrSL(E, N, 1) ^ Pt.rotrSL(E, N, 8) ^ Pt.shrSL(E, N, 7), R = Fs[A - 2] | 0, M = js[A - 2] | 0, b = Pt.rotrSH(R, M, 19) ^ Pt.rotrBH(R, M, 61) ^ Pt.shrSH(R, M, 6), _ = Pt.rotrSL(R, M, 19) ^ Pt.rotrBL(R, M, 61) ^ Pt.shrSL(R, M, 6), W = Pt.add4L(re, _, js[A - 7], js[A - 16]), z = Pt.add4H(W, X, b, Fs[A - 7], Fs[A - 16]);
      Fs[A] = z | 0, js[A] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: k, Gh: S, Gl: L, Hh: U, Hl: D } = this;
    for (let A = 0; A < 80; A++) {
      const E = Pt.rotrSH(l, g, 14) ^ Pt.rotrSH(l, g, 18) ^ Pt.rotrBH(l, g, 41), N = Pt.rotrSL(l, g, 14) ^ Pt.rotrSL(l, g, 18) ^ Pt.rotrBL(l, g, 41), X = l & w ^ ~l & S, re = g & k ^ ~g & L, R = Pt.add5L(D, N, re, ME[A], js[A]), M = Pt.add5H(R, U, E, X, _E[A], Fs[A]), b = R | 0, _ = Pt.rotrSH(r, s, 28) ^ Pt.rotrBH(r, s, 34) ^ Pt.rotrBH(r, s, 39), W = Pt.rotrSL(r, s, 28) ^ Pt.rotrBL(r, s, 34) ^ Pt.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, q = s & i ^ s & u ^ i & u;
      U = S | 0, D = L | 0, S = w | 0, L = k | 0, w = l | 0, k = g | 0, { h: l, l: g } = Pt.add(d | 0, f | 0, M | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Pt.add3L(b, W, q);
      r = Pt.add3H(J, M, _, z), s = J | 0;
    }
    ({ h: r, l: s } = Pt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Pt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Pt.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Pt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Pt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: k } = Pt.add(this.Fh | 0, this.Fl | 0, w | 0, k | 0), { h: S, l: L } = Pt.add(this.Gh | 0, this.Gl | 0, S | 0, L | 0), { h: U, l: D } = Pt.add(this.Hh | 0, this.Hl | 0, U | 0, D | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, k, S, L, U, D);
  }
  roundClean() {
    Fs.fill(0), js.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, PE = class extends cd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, HE = class extends cd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, OE = class extends cd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ua(() => new cd());
ua(() => new PE());
ua(() => new HE());
ua(() => new OE());
var Nu = { exports: {} };
Nu.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", u = "[object Date]", d = "[object Error]", f = "[object Function]", l = "[object GeneratorFunction]", g = "[object Map]", w = "[object Number]", k = "[object Object]", S = "[object Promise]", L = "[object RegExp]", U = "[object Set]", D = "[object String]", A = "[object Symbol]", E = "[object WeakMap]", N = "[object ArrayBuffer]", X = "[object DataView]", re = "[object Float32Array]", R = "[object Float64Array]", M = "[object Int8Array]", b = "[object Int16Array]", _ = "[object Int32Array]", W = "[object Uint8Array]", z = "[object Uint8ClampedArray]", q = "[object Uint16Array]", J = "[object Uint32Array]", ye = /[\\^$.*+?()[\]{}|]/g, Pe = /\w*$/, Ue = /^\[object .+?Constructor\]$/, $ = /^(?:0|[1-9]\d*)$/, P = {};
  P[o] = P[i] = P[N] = P[X] = P[a] = P[u] = P[re] = P[R] = P[M] = P[b] = P[_] = P[g] = P[w] = P[k] = P[L] = P[U] = P[D] = P[A] = P[W] = P[z] = P[q] = P[J] = !0, P[d] = P[f] = P[E] = !1;
  var ce = typeof Tr == "object" && Tr && Tr.Object === Object && Tr, Ie = typeof self == "object" && self && self.Object === Object && self, Ne = ce || Ie || Function("return this")(), et = t && !t.nodeType && t, Xt = et && !0 && e && !e.nodeType && e, tt = Xt && Xt.exports === et;
  function ke(y, C) {
    return y.set(C[0], C[1]), y;
  }
  function ne(y, C) {
    return y.add(C), y;
  }
  function fe(y, C) {
    for (var G = -1, K = y ? y.length : 0; ++G < K && C(y[G], G, y) !== !1; )
      ;
    return y;
  }
  function te(y, C) {
    for (var G = -1, K = C.length, Be = y.length; ++G < K; )
      y[Be + G] = C[G];
    return y;
  }
  function v(y, C, G, K) {
    for (var Be = -1, me = y ? y.length : 0; ++Be < me; )
      G = C(G, y[Be], Be, y);
    return G;
  }
  function F(y, C) {
    for (var G = -1, K = Array(y); ++G < y; )
      K[G] = C(G);
    return K;
  }
  function se(y, C) {
    return y == null ? void 0 : y[C];
  }
  function xe(y) {
    var C = !1;
    if (y != null && typeof y.toString != "function")
      try {
        C = !!(y + "");
      } catch {
      }
    return C;
  }
  function be(y) {
    var C = -1, G = Array(y.size);
    return y.forEach(function(K, Be) {
      G[++C] = [Be, K];
    }), G;
  }
  function H(y, C) {
    return function(G) {
      return y(C(G));
    };
  }
  function ie(y) {
    var C = -1, G = Array(y.size);
    return y.forEach(function(K) {
      G[++C] = K;
    }), G;
  }
  var ue = Array.prototype, V = Function.prototype, oe = Object.prototype, he = Ne["__core-js_shared__"], nt = function() {
    var y = /[^.]+$/.exec(he && he.keys && he.keys.IE_PROTO || "");
    return y ? "Symbol(src)_1." + y : "";
  }(), it = V.toString, Ae = oe.hasOwnProperty, Fe = oe.toString, ht = RegExp(
    "^" + it.call(Ae).replace(ye, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Ee = tt ? Ne.Buffer : void 0, Ye = Ne.Symbol, He = Ne.Uint8Array, Tt = H(Object.getPrototypeOf, Object), We = Object.create, B = oe.propertyIsEnumerable, O = ue.splice, ae = Object.getOwnPropertySymbols, de = Ee ? Ee.isBuffer : void 0, Ce = H(Object.keys, Object), at = jr(Ne, "DataView"), _e = jr(Ne, "Map"), pe = jr(Ne, "Promise"), Ve = jr(Ne, "Set"), je = jr(Ne, "WeakMap"), It = jr(Object, "create"), on = pr(at), dn = pr(_e), I = pr(pe), Q = pr(Ve), le = pr(je), Z = Ye ? Ye.prototype : void 0, ee = Z ? Z.valueOf : void 0;
  function ve(y) {
    var C = -1, G = y ? y.length : 0;
    for (this.clear(); ++C < G; ) {
      var K = y[C];
      this.set(K[0], K[1]);
    }
  }
  function Je() {
    this.__data__ = It ? It(null) : {};
  }
  function Xe(y) {
    return this.has(y) && delete this.__data__[y];
  }
  function Me(y) {
    var C = this.__data__;
    if (It) {
      var G = C[y];
      return G === r ? void 0 : G;
    }
    return Ae.call(C, y) ? C[y] : void 0;
  }
  function Nt(y) {
    var C = this.__data__;
    return It ? C[y] !== void 0 : Ae.call(C, y);
  }
  function ct(y, C) {
    var G = this.__data__;
    return G[y] = It && C === void 0 ? r : C, this;
  }
  ve.prototype.clear = Je, ve.prototype.delete = Xe, ve.prototype.get = Me, ve.prototype.has = Nt, ve.prototype.set = ct;
  function Et(y) {
    var C = -1, G = y ? y.length : 0;
    for (this.clear(); ++C < G; ) {
      var K = y[C];
      this.set(K[0], K[1]);
    }
  }
  function Gt() {
    this.__data__ = [];
  }
  function Ft(y) {
    var C = this.__data__, G = Kn(C, y);
    if (G < 0)
      return !1;
    var K = C.length - 1;
    return G == K ? C.pop() : O.call(C, G, 1), !0;
  }
  function $t(y) {
    var C = this.__data__, G = Kn(C, y);
    return G < 0 ? void 0 : C[G][1];
  }
  function mn(y) {
    return Kn(this.__data__, y) > -1;
  }
  function qn(y, C) {
    var G = this.__data__, K = Kn(G, y);
    return K < 0 ? G.push([y, C]) : G[K][1] = C, this;
  }
  Et.prototype.clear = Gt, Et.prototype.delete = Ft, Et.prototype.get = $t, Et.prototype.has = mn, Et.prototype.set = qn;
  function hn(y) {
    var C = -1, G = y ? y.length : 0;
    for (this.clear(); ++C < G; ) {
      var K = y[C];
      this.set(K[0], K[1]);
    }
  }
  function To() {
    this.__data__ = {
      hash: new ve(),
      map: new (_e || Et)(),
      string: new ve()
    };
  }
  function Fr(y) {
    return ho(this, y).delete(y);
  }
  function ya(y) {
    return ho(this, y).get(y);
  }
  function Br(y) {
    return ho(this, y).has(y);
  }
  function ma(y, C) {
    return ho(this, y).set(y, C), this;
  }
  hn.prototype.clear = To, hn.prototype.delete = Fr, hn.prototype.get = ya, hn.prototype.has = Br, hn.prototype.set = ma;
  function No(y) {
    this.__data__ = new Et(y);
  }
  function jt() {
    this.__data__ = new Et();
  }
  function Sn(y) {
    return this.__data__.delete(y);
  }
  function wa(y) {
    return this.__data__.get(y);
  }
  function ba(y) {
    return this.__data__.has(y);
  }
  function Bo(y, C) {
    var G = this.__data__;
    if (G instanceof Et) {
      var K = G.__data__;
      if (!_e || K.length < n - 1)
        return K.push([y, C]), this;
      G = this.__data__ = new hn(K);
    }
    return G.set(y, C), this;
  }
  No.prototype.clear = jt, No.prototype.delete = Sn, No.prototype.get = wa, No.prototype.has = ba, No.prototype.set = Bo;
  function to(y, C) {
    var G = yo(y) || Ii(y) ? F(y.length, String) : [], K = G.length, Be = !!K;
    for (var me in y)
      Ae.call(y, me) && !(Be && (me == "length" || Sc(me, K))) && G.push(me);
    return G;
  }
  function xn(y, C, G) {
    var K = y[C];
    (!(Ae.call(y, C) && go(K, G)) || G === void 0 && !(C in y)) && (y[C] = G);
  }
  function Kn(y, C) {
    for (var G = y.length; G--; )
      if (go(y[G][0], C))
        return G;
    return -1;
  }
  function _r(y, C) {
    return y && St(C, os(C), y);
  }
  function j(y, C, G, K, Be, me, Qe) {
    var rt;
    if (K && (rt = me ? K(y, Be, me, Qe) : K(y)), rt !== void 0)
      return rt;
    if (!As(y))
      return y;
    var yt = yo(y);
    if (yt) {
      if (rt = ns(y), !C)
        return Ei(y, rt);
    } else {
      var mt = hr(y), $n = mt == f || mt == l;
      if (Ci(y))
        return Mr(y, C);
      if (mt == k || mt == o || $n && !me) {
        if (xe(y))
          return me ? y : {};
        if (rt = vs($n ? {} : y), !C)
          return no(y, _r(rt, y));
      } else {
        if (!P[mt])
          return me ? y : {};
        rt = bc(y, mt, j, C);
      }
    }
    Qe || (Qe = new No());
    var Yn = Qe.get(y);
    if (Yn)
      return Yn;
    if (Qe.set(y, rt), !yt)
      var wo = G ? ks(y) : os(y);
    return fe(wo || y, function(Li, cr) {
      wo && (cr = Li, Li = y[cr]), xn(rt, cr, j(Li, C, G, K, cr, y, Qe));
    }), rt;
  }
  function bt(y) {
    return As(y) ? We(y) : {};
  }
  function Vn(y, C, G) {
    var K = C(y);
    return yo(y) ? K : te(K, G(y));
  }
  function vi(y) {
    return Fe.call(y);
  }
  function Sa(y) {
    if (!As(y) || vr(y))
      return !1;
    var C = mo(y) || xe(y) ? ht : Ue;
    return C.test(pr(y));
  }
  function Ss(y) {
    if (!wn(y))
      return Ce(y);
    var C = [];
    for (var G in Object(y))
      Ae.call(y, G) && G != "constructor" && C.push(G);
    return C;
  }
  function Mr(y, C) {
    if (C)
      return y.slice();
    var G = new y.constructor(y.length);
    return y.copy(G), G;
  }
  function _o(y) {
    var C = new y.constructor(y.byteLength);
    return new He(C).set(new He(y)), C;
  }
  function es(y, C) {
    var G = C ? _o(y.buffer) : y.buffer;
    return new y.constructor(G, y.byteOffset, y.byteLength);
  }
  function Ai(y, C, G) {
    var K = C ? G(be(y), !0) : be(y);
    return v(K, ke, new y.constructor());
  }
  function xs(y) {
    var C = new y.constructor(y.source, Pe.exec(y));
    return C.lastIndex = y.lastIndex, C;
  }
  function wc(y, C, G) {
    var K = C ? G(ie(y), !0) : ie(y);
    return v(K, ne, new y.constructor());
  }
  function Mo(y) {
    return ee ? Object(ee.call(y)) : {};
  }
  function ts(y, C) {
    var G = C ? _o(y.buffer) : y.buffer;
    return new y.constructor(G, y.byteOffset, y.length);
  }
  function Ei(y, C) {
    var G = -1, K = y.length;
    for (C || (C = Array(K)); ++G < K; )
      C[G] = y[G];
    return C;
  }
  function St(y, C, G, K) {
    G || (G = {});
    for (var Be = -1, me = C.length; ++Be < me; ) {
      var Qe = C[Be], rt = void 0;
      xn(G, Qe, rt === void 0 ? y[Qe] : rt);
    }
    return G;
  }
  function no(y, C) {
    return St(y, po(y), C);
  }
  function ks(y) {
    return Vn(y, os, po);
  }
  function ho(y, C) {
    var G = y.__data__;
    return ar(C) ? G[typeof C == "string" ? "string" : "hash"] : G.map;
  }
  function jr(y, C) {
    var G = se(y, C);
    return Sa(G) ? G : void 0;
  }
  var po = ae ? H(ae, Object) : x, hr = vi;
  (at && hr(new at(new ArrayBuffer(1))) != X || _e && hr(new _e()) != g || pe && hr(pe.resolve()) != S || Ve && hr(new Ve()) != U || je && hr(new je()) != E) && (hr = function(y) {
    var C = Fe.call(y), G = C == k ? y.constructor : void 0, K = G ? pr(G) : void 0;
    if (K)
      switch (K) {
        case on:
          return X;
        case dn:
          return g;
        case I:
          return S;
        case Q:
          return U;
        case le:
          return E;
      }
    return C;
  });
  function ns(y) {
    var C = y.length, G = y.constructor(C);
    return C && typeof y[0] == "string" && Ae.call(y, "index") && (G.index = y.index, G.input = y.input), G;
  }
  function vs(y) {
    return typeof y.constructor == "function" && !wn(y) ? bt(Tt(y)) : {};
  }
  function bc(y, C, G, K) {
    var Be = y.constructor;
    switch (C) {
      case N:
        return _o(y);
      case a:
      case u:
        return new Be(+y);
      case X:
        return es(y, K);
      case re:
      case R:
      case M:
      case b:
      case _:
      case W:
      case z:
      case q:
      case J:
        return ts(y, K);
      case g:
        return Ai(y, K, G);
      case w:
      case D:
        return new Be(y);
      case L:
        return xs(y);
      case U:
        return wc(y, K, G);
      case A:
        return Mo(y);
    }
  }
  function Sc(y, C) {
    return C = C ?? s, !!C && (typeof y == "number" || $.test(y)) && y > -1 && y % 1 == 0 && y < C;
  }
  function ar(y) {
    var C = typeof y;
    return C == "string" || C == "number" || C == "symbol" || C == "boolean" ? y !== "__proto__" : y === null;
  }
  function vr(y) {
    return !!nt && nt in y;
  }
  function wn(y) {
    var C = y && y.constructor, G = typeof C == "function" && C.prototype || oe;
    return y === G;
  }
  function pr(y) {
    if (y != null) {
      try {
        return it.call(y);
      } catch {
      }
      try {
        return y + "";
      } catch {
      }
    }
    return "";
  }
  function $i(y) {
    return j(y, !0, !0);
  }
  function go(y, C) {
    return y === C || y !== y && C !== C;
  }
  function Ii(y) {
    return Bn(y) && Ae.call(y, "callee") && (!B.call(y, "callee") || Fe.call(y) == o);
  }
  var yo = Array.isArray;
  function rs(y) {
    return y != null && xa(y.length) && !mo(y);
  }
  function Bn(y) {
    return er(y) && rs(y);
  }
  var Ci = de || T;
  function mo(y) {
    var C = As(y) ? Fe.call(y) : "";
    return C == f || C == l;
  }
  function xa(y) {
    return typeof y == "number" && y > -1 && y % 1 == 0 && y <= s;
  }
  function As(y) {
    var C = typeof y;
    return !!y && (C == "object" || C == "function");
  }
  function er(y) {
    return !!y && typeof y == "object";
  }
  function os(y) {
    return rs(y) ? to(y) : Ss(y);
  }
  function x() {
    return [];
  }
  function T() {
    return !1;
  }
  e.exports = $i;
})(Nu, Nu.exports);
var UE = Nu.exports;
const m1 = /* @__PURE__ */ Cw(UE);
var Qf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Qf || (Qf = {}));
function DE(e, t) {
  return { type: Qf.Address, version: e, hash160: t };
}
function FE(e) {
  return da.c32address(e.version, e.hash160);
}
const jE = (e) => dE(l1(e)), RE = (e) => ft(jE(e));
Dn.hmacSha256Sync = (e, ...t) => {
  const n = a1.create(l1, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function zE(e, t = "mainnet") {
  t = r1(t), e = typeof e == "string" ? tn(e) : e;
  const n = rE(ds.P2PKH, t), r = DE(n, RE(e));
  return FE(r);
}
function VE(e, t) {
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
  const s = r.issuer.publicKey, o = zE(s);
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
function XE(e, t = null) {
  let n;
  t ? n = VE(e, t) : n = dr.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const ty = "_blockstackDidCheckEchoReply", GE = "echoReply", qE = "authContinuation";
function KE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function YE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[ty];
  if (typeof t == "boolean")
    return t;
  const n = KE(e.location.search), r = n[GE];
  if (r) {
    e[ty] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[qE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class eh {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Uw();
    else
      throw new Hx("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new Hg(t.sessionOptions) : this.store = new Hg() : t ? this.store = new Pg(t.sessionOptions) : this.store = new Pg();
  }
  makeAuthRequestToken(t, n, r, s, o, i = Ux().getTime(), a = {}) {
    const u = this.appConfig;
    if (!u)
      throw new jf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || u.redirectURI(), r = r || u.manifestURI(), s = s || u.scopes, o = o || u.appDomain, MA(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = _A();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Qh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (YE())
        return Ua.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      Ua.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = ak()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new wl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = dr.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await DA(t))
      throw new wl("Invalid authentication response.");
    let a = o.private_key, u = o.core_token;
    if (jd(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await _g(s, o.private_key);
          } catch {
            if (Ua.warn("Failed decryption of appPrivateKey, will try to use as given"), !Dn.isValidPrivateKey(o.private_key))
              throw new wl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (u != null)
          try {
            u = await _g(s, u);
          } catch {
            Ua.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new wl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Wx, f;
    jd(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), jd(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const l = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: e1(o.iss),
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
        l.profile = Object.assign({}, _x);
      else {
        const k = await w.text(), S = JSON.parse(k);
        l.profile = XE(S[0].token);
      }
    } else
      l.profile = o.profile;
    return r.userData = l, this.store.setSessionData(r), l;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new jf("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Wv(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Jv(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
eh.prototype.makeAuthRequest = eh.prototype.makeAuthRequestToken;
const WE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], JE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = WE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!ld(r.id));
  return t.concat(n);
}, ld = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), w1 = "STX_PROVIDER", ys = () => typeof window > "u" ? null : window.localStorage.getItem(w1), ZE = (e) => {
  typeof window < "u" && window.localStorage.setItem(w1, e);
}, QE = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function e3(e, t) {
  const n = {};
  return Object.assign(n, QE, t), await fetch(e, n);
}
function t3(e) {
  let t = e3, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function n3(...e) {
  const { fetchLib: t, middlewares: n } = t3(e);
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
var nc;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(nc || (nc = {}));
var Qi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Qi || (Qi = {}));
var ny;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(ny || (ny = {}));
const r3 = "https://api.mainnet.hiro.so", o3 = "https://api.testnet.hiro.so", s3 = "http://localhost:3999", i3 = ["mainnet", "testnet", "devnet", "mocknet"];
class ea {
  constructor(t) {
    this.version = Qi.Mainnet, this.chainId = nc.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Qi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? n3();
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
ea.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new th();
    case "testnet":
      return new nh();
    case "devnet":
      return new a3();
    case "mocknet":
      return new b1();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${i3.join(", ")}`);
  }
};
ea.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : ea.fromName(e);
class th extends ea {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? r3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Qi.Mainnet, this.chainId = nc.Mainnet;
  }
}
class nh extends ea {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? o3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Qi.Testnet, this.chainId = nc.Testnet;
  }
}
class b1 extends ea {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? s3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Qi.Testnet, this.chainId = nc.Testnet;
  }
}
const a3 = b1;
var ta;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(ta || (ta = {}));
var Bu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Bu || (Bu = {}));
ta.Mainnet;
var na;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(na || (na = {}));
var ra;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ra || (ra = {}));
na.Mainnet;
const c3 = {
  chainId: ta.Mainnet,
  transactionVersion: na.Mainnet,
  peerNetworkId: Bu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: ra.MainnetSingleSig,
    multiSig: ra.MainnetMultiSig
  },
  client: { baseUrl: Pw }
}, rh = {
  chainId: ta.Testnet,
  transactionVersion: na.Testnet,
  peerNetworkId: Bu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: ra.TestnetSingleSig,
    multiSig: ra.TestnetMultiSig
  },
  client: { baseUrl: Hw }
}, hu = {
  ...rh,
  addressVersion: { ...rh.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Ow }
}, l3 = {
  ...hu,
  addressVersion: { ...hu.addressVersion },
  client: { ...hu.client }
};
function u3(e) {
  switch (e) {
    case "mainnet":
      return c3;
    case "testnet":
      return rh;
    case "devnet":
      return hu;
    case "mocknet":
      return l3;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function d3(e) {
  return typeof e == "string" ? u3(e) : e;
}
function f3(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const ry = /* @__PURE__ */ new Map();
function S1(e, t) {
  const n = ry.get(e);
  if (n !== void 0)
    return n(t);
  const r = f3(e);
  return ry.set(e, r), S1(e, t);
}
let yn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? tn(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return rk(this.readBytes(4), 0);
  }
  readUInt8() {
    return tk(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Qx(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = ft(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = ft(n);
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
    if (S1(t, r))
      return r;
    throw n(r);
  }
};
const h3 = 128, p3 = 128, x1 = 16, Xi = 32, oh = 80, ud = 65, g3 = 32, y3 = 64, _u = 34, m3 = 1 + 16 * 1024 * 1024, w3 = 165, b3 = 16, S3 = 16, x3 = 20, k3 = S3 + 2 + x3, v3 = k3 + 4, A3 = m3 + (w3 + b3 * v3);
var sn;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(sn || (sn = {}));
var sh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(sh || (sh = {}));
var Gr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Gr || (Gr = {}));
const Kd = ["onChainOnly", "offChainOnly", "any"];
Kd[0] + "", Gr.OnChainOnly, Kd[1] + "", Gr.OffChainOnly, Kd[2] + "", Gr.Any, Gr.OnChainOnly + "", Gr.OnChainOnly, Gr.OffChainOnly + "", Gr.OffChainOnly, Gr.Any + "", Gr.Any;
var Mu;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Mu || (Mu = {}));
var vn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(vn || (vn = {}));
var On;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(On || (On = {}));
var fn;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(fn || (fn = {}));
var Nn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Nn || (Nn = {}));
var Uc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Uc || (Uc = {}));
var ih;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(ih || (ih = {}));
var ah;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(ah || (ah = {}));
var Lr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Lr || (Lr = {}));
var oy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(oy || (oy = {}));
var ch;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(ch || (ch = {}));
var Eo;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Eo || (Eo = {}));
var sy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(sy || (sy = {}));
let dd = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Da = class extends dd {
  constructor(t) {
    super(t);
  }
}, $r = class extends dd {
  constructor(t) {
    super(t);
  }
}, Pu = class extends dd {
  constructor(t) {
    super(t);
  }
}, Di = class extends dd {
  constructor(t) {
    super(t);
  }
};
function lh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function E3(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function k1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function $3(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  lh(e.outputLen), lh(e.blockLen);
}
function I3(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function C3(e, t) {
  k1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Fi = {
  number: lh,
  bool: E3,
  bytes: k1,
  hash: $3,
  exists: I3,
  output: C3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Yd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Do = (e, t) => e << 32 - t | e >>> t, L3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!L3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function T3(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function wp(e) {
  if (typeof e == "string" && (e = T3(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let v1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function fa(e) {
  const t = (r) => e().update(wp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let A1 = class extends v1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Fi.hash(t);
    const r = wp(n);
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
    return Fi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Fi.exists(this), Fi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const E1 = (e, t, n) => new A1(e, t).update(n).digest();
E1.create = (e, t) => new A1(e, t);
function N3(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let bp = class extends v1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Yd(this.buffer);
  }
  update(t) {
    Fi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = wp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = Yd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Fi.exists(this), Fi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    N3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Yd(t), u = this.outputLen;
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
const B3 = (e, t, n) => e & t ^ ~e & n, _3 = (e, t, n) => e & t ^ e & n ^ t & n, M3 = new Uint32Array([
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
]), Rs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), zs = new Uint32Array(64);
let $1 = class extends bp {
  constructor() {
    super(64, 32, 8, !1), this.A = Rs[0] | 0, this.B = Rs[1] | 0, this.C = Rs[2] | 0, this.D = Rs[3] | 0, this.E = Rs[4] | 0, this.F = Rs[5] | 0, this.G = Rs[6] | 0, this.H = Rs[7] | 0;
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
      zs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = zs[l - 15], w = zs[l - 2], k = Do(g, 7) ^ Do(g, 18) ^ g >>> 3, S = Do(w, 17) ^ Do(w, 19) ^ w >>> 10;
      zs[l] = S + zs[l - 7] + k + zs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Do(a, 6) ^ Do(a, 11) ^ Do(a, 25), w = f + g + B3(a, u, d) + M3[l] + zs[l] | 0, S = (Do(r, 2) ^ Do(r, 13) ^ Do(r, 22)) + _3(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    zs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, P3 = class extends $1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Sp = fa(() => new $1());
fa(() => new P3());
const H3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), I1 = Uint8Array.from({ length: 16 }, (e, t) => t), O3 = I1.map((e) => (9 * e + 5) % 16);
let xp = [I1], kp = [O3];
for (let e = 0; e < 4; e++)
  for (let t of [xp, kp])
    t.push(t[e].map((n) => H3[n]));
const C1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), U3 = xp.map((e, t) => e.map((n) => C1[t][n])), D3 = kp.map((e, t) => e.map((n) => C1[t][n])), F3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), j3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Bl = (e, t) => e << t | e >>> 32 - t;
function iy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const _l = new Uint32Array(16);
let R3 = class extends bp {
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
      _l[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const k = 4 - w, S = F3[w], L = j3[w], U = xp[w], D = kp[w], A = U3[w], E = D3[w];
      for (let N = 0; N < 16; N++) {
        const X = Bl(r + iy(w, o, a, d) + _l[U[N]] + S, A[N]) + l | 0;
        r = l, l = d, d = Bl(a, 10) | 0, a = o, o = X;
      }
      for (let N = 0; N < 16; N++) {
        const X = Bl(s + iy(k, i, u, f) + _l[D[N]] + L, E[N]) + g | 0;
        s = g, g = f, f = Bl(u, 10) | 0, u = i, i = X;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    _l.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const z3 = fa(() => new R3()), Ml = BigInt(2 ** 32 - 1), uh = BigInt(32);
function L1(e, t = !1) {
  return t ? { h: Number(e & Ml), l: Number(e >> uh & Ml) } : { h: Number(e >> uh & Ml) | 0, l: Number(e & Ml) | 0 };
}
function V3(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = L1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const X3 = (e, t) => BigInt(e >>> 0) << uh | BigInt(t >>> 0), G3 = (e, t, n) => e >>> n, q3 = (e, t, n) => e << 32 - n | t >>> n, K3 = (e, t, n) => e >>> n | t << 32 - n, Y3 = (e, t, n) => e << 32 - n | t >>> n, W3 = (e, t, n) => e << 64 - n | t >>> n - 32, J3 = (e, t, n) => e >>> n - 32 | t << 64 - n, Z3 = (e, t) => t, Q3 = (e, t) => e, e4 = (e, t, n) => e << n | t >>> 32 - n, t4 = (e, t, n) => t << n | e >>> 32 - n, n4 = (e, t, n) => t << n - 32 | e >>> 64 - n, r4 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function o4(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const s4 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), i4 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, a4 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), c4 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, l4 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), u4 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ht = {
  fromBig: L1,
  split: V3,
  toBig: X3,
  shrSH: G3,
  shrSL: q3,
  rotrSH: K3,
  rotrSL: Y3,
  rotrBH: W3,
  rotrBL: J3,
  rotr32H: Z3,
  rotr32L: Q3,
  rotlSH: e4,
  rotlSL: t4,
  rotlBH: n4,
  rotlBL: r4,
  add: o4,
  add3L: s4,
  add3H: i4,
  add4L: a4,
  add4H: c4,
  add5H: u4,
  add5L: l4
}, [d4, f4] = Ht.split([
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
].map((e) => BigInt(e))), Vs = new Uint32Array(80), Xs = new Uint32Array(80);
let fd = class extends bp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: k, Hh: S, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Vs[A] = t.getUint32(n), Xs[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Vs[A - 15] | 0, N = Xs[A - 15] | 0, X = Ht.rotrSH(E, N, 1) ^ Ht.rotrSH(E, N, 8) ^ Ht.shrSH(E, N, 7), re = Ht.rotrSL(E, N, 1) ^ Ht.rotrSL(E, N, 8) ^ Ht.shrSL(E, N, 7), R = Vs[A - 2] | 0, M = Xs[A - 2] | 0, b = Ht.rotrSH(R, M, 19) ^ Ht.rotrBH(R, M, 61) ^ Ht.shrSH(R, M, 6), _ = Ht.rotrSL(R, M, 19) ^ Ht.rotrBL(R, M, 61) ^ Ht.shrSL(R, M, 6), W = Ht.add4L(re, _, Xs[A - 7], Xs[A - 16]), z = Ht.add4H(W, X, b, Vs[A - 7], Vs[A - 16]);
      Vs[A] = z | 0, Xs[A] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: k, Gh: S, Gl: L, Hh: U, Hl: D } = this;
    for (let A = 0; A < 80; A++) {
      const E = Ht.rotrSH(l, g, 14) ^ Ht.rotrSH(l, g, 18) ^ Ht.rotrBH(l, g, 41), N = Ht.rotrSL(l, g, 14) ^ Ht.rotrSL(l, g, 18) ^ Ht.rotrBL(l, g, 41), X = l & w ^ ~l & S, re = g & k ^ ~g & L, R = Ht.add5L(D, N, re, f4[A], Xs[A]), M = Ht.add5H(R, U, E, X, d4[A], Vs[A]), b = R | 0, _ = Ht.rotrSH(r, s, 28) ^ Ht.rotrBH(r, s, 34) ^ Ht.rotrBH(r, s, 39), W = Ht.rotrSL(r, s, 28) ^ Ht.rotrBL(r, s, 34) ^ Ht.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, q = s & i ^ s & u ^ i & u;
      U = S | 0, D = L | 0, S = w | 0, L = k | 0, w = l | 0, k = g | 0, { h: l, l: g } = Ht.add(d | 0, f | 0, M | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Ht.add3L(b, W, q);
      r = Ht.add3H(J, M, _, z), s = J | 0;
    }
    ({ h: r, l: s } = Ht.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ht.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ht.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ht.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ht.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: k } = Ht.add(this.Fh | 0, this.Fl | 0, w | 0, k | 0), { h: S, l: L } = Ht.add(this.Gh | 0, this.Gl | 0, S | 0, L | 0), { h: U, l: D } = Ht.add(this.Hh | 0, this.Hl | 0, U | 0, D | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, k, S, L, U, D);
  }
  roundClean() {
    Vs.fill(0), Xs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, h4 = class extends fd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, p4 = class extends fd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, g4 = class extends fd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
fa(() => new fd());
fa(() => new h4());
const y4 = fa(() => new p4());
fa(() => new g4());
var Jt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Jt || (Jt = {}));
var Qn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Qn || (Qn = {}));
function vp(e) {
  return Qn[e];
}
const m4 = () => ({ type: Jt.BoolTrue }), w4 = () => ({ type: Jt.BoolFalse }), b4 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Jt.Buffer, value: ft(e) };
}, ay = BigInt("0xffffffffffffffffffffffffffffffff"), S4 = BigInt(0), cy = BigInt("0x7fffffffffffffffffffffffffffffff"), ly = BigInt("-170141183460469231731687303715884105728"), x4 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = zf(tn(e))), Dr(e, Uint8Array) && (e = zf(e));
  const t = xr(e);
  if (t > cy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${cy}`);
  if (t < ly)
    throw new RangeError(`Cannot construct clarity integer form value less than ${ly}`);
  return { type: Jt.Int, value: t };
}, k4 = (e) => {
  const t = xr(e);
  if (t < S4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > ay)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${ay}`);
  return { type: Jt.UInt, value: t };
};
function v4(e) {
  return { type: Jt.List, value: e };
}
function T1() {
  return { type: Jt.OptionalNone };
}
function N1(e) {
  return { type: Jt.OptionalSome, value: e };
}
var Ze;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ze || (Ze = {}));
function A4() {
  return {
    type: Ze.Address,
    version: ra.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function uy(e) {
  if (e && F1(e, _u))
    throw new Error(`Memo exceeds maximum length of ${_u} bytes`);
  return { type: Ze.MemoString, content: e };
}
function Ap(e, t) {
  return {
    type: Ze.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function dh(e) {
  if (tn(e).byteLength != ud)
    throw Error("Invalid signature");
  return {
    type: Ze.MessageSignature,
    data: e
  };
}
function E4(e, t, n) {
  return typeof e == "string" && (e = j4(e)), typeof n == "string" && (n = uy(n)), {
    type: Ze.Payload,
    payloadType: sn.TokenTransfer,
    recipient: e,
    amount: xr(t),
    memo: n ?? uy("")
  };
}
function $4(e, t, n, r) {
  return typeof t == "string" && (t = Lo(t)), typeof n == "string" && (n = Lo(n)), {
    type: Ze.Payload,
    payloadType: sn.ContractCall,
    contractAddress: typeof e == "string" ? ki(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function I4(e) {
  return Lo(e, 4, 1e5);
}
function dy(e, t, n) {
  return typeof e == "string" && (e = Lo(e)), typeof t == "string" && (t = I4(t)), typeof n == "number" ? {
    type: Ze.Payload,
    payloadType: sn.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ze.Payload,
    payloadType: sn.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function C4() {
  return { type: Ze.Payload, payloadType: sn.PoisonMicroblock };
}
function fy(e, t) {
  if (e.byteLength != Xi)
    throw Error(`Coinbase buffer size must be ${Xi} bytes`);
  return t != null ? {
    type: Ze.Payload,
    payloadType: sn.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ze.Payload,
    payloadType: sn.Coinbase,
    coinbaseBytes: e
  };
}
function L4(e, t, n) {
  if (e.byteLength != Xi)
    throw Error(`Coinbase buffer size must be ${Xi} bytes`);
  if (n.byteLength != oh)
    throw Error(`VRF proof buffer size must be ${oh} bytes`);
  return {
    type: Ze.Payload,
    payloadType: sn.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Jt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function T4(e, t, n, r, s, o, i) {
  return {
    type: Ze.Payload,
    payloadType: sn.TenureChange,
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
  const r = t || 1, s = n || h3;
  if (F1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ze.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function N4(e, t, n) {
  return {
    type: Ze.Asset,
    address: ki(e),
    contractName: Lo(t),
    assetName: Lo(n)
  };
}
function ki(e) {
  const t = da.c32addressDecode(e);
  return {
    type: Ze.Address,
    version: t[0],
    hash160: t[1]
  };
}
function B4(e, t) {
  const n = ki(e), r = Lo(t);
  return {
    type: Ze.Principal,
    prefix: Lr.Contract,
    address: n,
    contractName: r
  };
}
function _4(e) {
  const t = ki(e);
  return {
    type: Ze.Principal,
    prefix: Lr.Standard,
    address: t
  };
}
function Fa(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ze.TransactionAuthField,
    contents: t
  };
}
function ls(e) {
  switch (e.type) {
    case Ze.Address:
      return cl(e);
    case Ze.Principal:
      return B1(e);
    case Ze.LengthPrefixedString:
      return oc(e);
    case Ze.MemoString:
      return P4(e);
    case Ze.Asset:
      return M1(e);
    case Ze.PostCondition:
      return H1(e);
    case Ze.PublicKey:
      return ph(e);
    case Ze.LengthPrefixedList:
      return Ep(e);
    case Ze.Payload:
      return O1(e);
    case Ze.TransactionAuthField:
      return F4(e);
    case Ze.MessageSignature:
      return $p(e);
  }
}
function cl(e) {
  const t = [];
  return t.push(tn(rl(e.version, 1))), t.push(tn(e.hash160)), Rn(t);
}
function rc(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = Zu(ft(t.readBytes(1))), r = ft(t.readBytes(20));
  return { type: Ze.Address, version: n, hash160: r };
}
function B1(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === Lr.Standard || e.prefix === Lr.Contract) && t.push(cl(e.address)), e.prefix === Lr.Contract && t.push(oc(e.contractName)), Rn(t);
}
function M4(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(Lr, (o) => {
    throw new $r(`Unexpected Principal payload type: ${o}`);
  });
  if (n === Lr.Origin)
    return { type: Ze.Principal, prefix: n };
  const r = rc(t);
  if (n === Lr.Standard)
    return { type: Ze.Principal, prefix: n, address: r };
  const s = co(t);
  return {
    type: Ze.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function oc(e) {
  const t = [], n = ca(e.content), r = n.byteLength;
  return t.push(tn(rl(r, e.lengthPrefixBytes))), t.push(n), Rn(t);
}
function co(e, t, n) {
  t = t || 1;
  const r = Dr(e, yn) ? e : new yn(e), s = Zu(ft(r.readBytes(t))), o = ol(r.readBytes(s));
  return Lo(o, t, n ?? 128);
}
function P4(e) {
  const t = [], n = ca(e.content), r = l$(ft(n), _u * 2);
  return t.push(tn(r)), Rn(t);
}
function _1(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  let n = ol(t.readBytes(_u));
  return n = n.replace(/\u0000*$/, ""), { type: Ze.MemoString, content: n };
}
function M1(e) {
  const t = [];
  return t.push(cl(e.address)), t.push(oc(e.contractName)), t.push(oc(e.assetName)), Rn(t);
}
function fh(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  return {
    type: Ze.Asset,
    address: rc(t),
    contractName: co(t),
    assetName: co(t)
  };
}
function Ep(e) {
  const t = e.values, n = [];
  n.push(tn(rl(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ls(r));
  return Rn(n);
}
function P1(e, t, n) {
  const r = Dr(e, yn) ? e : new yn(e), s = Zu(ft(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Ze.Address:
        o.push(rc(r));
        break;
      case Ze.LengthPrefixedString:
        o.push(co(r));
        break;
      case Ze.MemoString:
        o.push(_1(r));
        break;
      case Ze.Asset:
        o.push(fh(r));
        break;
      case Ze.PostCondition:
        o.push(O4(r));
        break;
      case Ze.PublicKey:
        o.push(gh(r));
        break;
      case Ze.TransactionAuthField:
        o.push(D4(r));
        break;
    }
  return Ap(o, n);
}
function H4(e) {
  return ft(H1(e));
}
function H1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(B1(e.principal)), (e.conditionType === vn.Fungible || e.conditionType === vn.NonFungible) && t.push(M1(e.asset)), e.conditionType === vn.NonFungible && t.push(Go(e.assetName)), t.push(e.conditionCode), e.conditionType === vn.STX || e.conditionType === vn.Fungible || e.conditionType === vn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Da("The post-condition amount may not be larger than 8 bytes");
    t.push(mi(e.amount, 8));
  }
  return Rn(t);
}
function O4(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(vn, (a) => {
    throw new $r(`Could not read ${a} as PostConditionType`);
  }), r = M4(t);
  let s, o, i;
  switch (n) {
    case vn.STX:
      return s = t.readUInt8Enum(Uc, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ft(t.readBytes(8))}`), {
        type: Ze.PostCondition,
        conditionType: vn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case vn.Fungible:
      return o = fh(t), s = t.readUInt8Enum(Uc, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ft(t.readBytes(8))}`), {
        type: Ze.PostCondition,
        conditionType: vn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case vn.NonFungible:
      o = fh(t);
      const a = Vo(t);
      return s = t.readUInt8Enum(ih, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), {
        type: Ze.PostCondition,
        conditionType: vn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case vn.Staking:
      return s = t.readUInt8Enum(Uc, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ft(t.readBytes(8))}`), {
        type: Ze.PostCondition,
        conditionType: vn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case vn.PoX: {
      const u = t.readUInt8Enum(ah, (d) => {
        throw new $r(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ze.PostCondition,
        conditionType: vn.PoX,
        principal: r,
        conditionCode: u
      };
    }
  }
}
function O1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case sn.TokenTransfer:
      t.push(Go(e.recipient)), t.push(mi(e.amount, 8)), t.push(ls(e.memo));
      break;
    case sn.ContractCall:
      t.push(ls(e.contractAddress)), t.push(ls(e.contractName)), t.push(ls(e.functionName));
      const n = new Uint8Array(4);
      Ki(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Go(r));
      });
      break;
    case sn.SmartContract:
      t.push(ls(e.contractName)), t.push(ls(e.codeBody));
      break;
    case sn.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ls(e.contractName)), t.push(ls(e.codeBody));
      break;
    case sn.PoisonMicroblock:
      break;
    case sn.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case sn.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Go(e.recipient));
      break;
    case sn.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Go(e.recipient ? N1(e.recipient) : T1())), t.push(e.vrfProof);
      break;
    case sn.TenureChange:
      t.push(tn(e.tenureHash)), t.push(tn(e.previousTenureHash)), t.push(tn(e.burnViewHash)), t.push(tn(e.previousTenureEnd)), t.push(Ki(new Uint8Array(4), e.previousTenureBlocks)), t.push(nk(new Uint8Array(1), e.cause)), t.push(tn(e.publicKeyHash));
      break;
  }
  return Rn(t);
}
function U4(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  switch (t.readUInt8Enum(sn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case sn.TokenTransfer:
      const r = Vo(t), s = xr(t.readBytes(8)), o = _1(t);
      return E4(r, s, o);
    case sn.ContractCall:
      const i = rc(t), a = co(t), u = co(t), d = [], f = t.readUInt32BE();
      for (let E = 0; E < f; E++) {
        const N = Vo(t);
        d.push(N);
      }
      return $4(i, a, u, d);
    case sn.SmartContract:
      const l = co(t), g = co(t, 4, 1e5);
      return dy(l, g);
    case sn.VersionedSmartContract: {
      const E = t.readUInt8Enum(sh, (re) => {
        throw new Error(`Cannot recognize ClarityVersion: ${re}`);
      }), N = co(t), X = co(t, 4, A3);
      return dy(N, X, E);
    }
    case sn.PoisonMicroblock:
      return C4();
    case sn.Coinbase: {
      const E = t.readBytes(Xi);
      return fy(E);
    }
    case sn.CoinbaseToAltRecipient: {
      const E = t.readBytes(Xi), N = Vo(t);
      return fy(E, N);
    }
    case sn.NakamotoCoinbase: {
      const E = t.readBytes(Xi), N = Vo(t), X = t.readBytes(oh);
      return L4(E, N, X);
    }
    case sn.TenureChange:
      const w = ft(t.readBytes(20)), k = ft(t.readBytes(20)), S = ft(t.readBytes(20)), L = ft(t.readBytes(32)), U = t.readUInt32BE(), D = t.readUInt8Enum(ch, (E) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${E}`);
      }), A = ft(t.readBytes(20));
      return T4(w, k, S, L, U, D, A);
  }
}
function hh(e) {
  const t = Dr(e, yn) ? e : new yn(e);
  return dh(ft(t.readBytes(ud)));
}
function D4(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(Eo, (r) => {
    throw new $r(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case Eo.PublicKeyCompressed:
      return Fa(Nn.Compressed, gh(t));
    case Eo.PublicKeyUncompressed:
      return Fa(Nn.Uncompressed, hc(S$(gh(t).data)));
    case Eo.SignatureCompressed:
      return Fa(Nn.Compressed, hh(t));
    case Eo.SignatureUncompressed:
      return Fa(Nn.Uncompressed, hh(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function $p(e) {
  return tn(e.data);
}
function F4(e) {
  const t = [];
  switch (e.contents.type) {
    case Ze.PublicKey:
      t.push(e.pubKeyEncoding === Nn.Compressed ? Eo.PublicKeyCompressed : Eo.PublicKeyUncompressed), t.push(tn(b$(e.contents.data)));
      break;
    case Ze.MessageSignature:
      t.push(e.pubKeyEncoding === Nn.Compressed ? Eo.SignatureCompressed : Eo.SignatureUncompressed), t.push($p(e.contents));
      break;
  }
  return Rn(t);
}
function ph(e) {
  return e.data.slice();
}
function gh(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8(), r = n === 4 ? y3 : g3;
  return hc(Rn([n, t.readBytes(r)]));
}
function Ip(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === fn.P2PKH || t === fn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === fn.P2WPKH || t === fn.P2WSH || t === fn.P2WSHNonSequential) && !r.map((s) => s.data).every(pc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case fn.P2PKH:
      return Pl(e, u$(r[0].data));
    case fn.P2WPKH:
      return Pl(e, d$(r[0].data));
    case fn.P2SH:
    case fn.P2SHNonSequential:
      return Pl(e, f$(n, r.map(ph)));
    case fn.P2WSH:
    case fn.P2WSHNonSequential:
      return Pl(e, h$(n, r.map(ph)));
  }
}
function Pl(e, t) {
  return { type: Ze.Address, version: e, hash160: t };
}
function Cp(e) {
  return da.c32address(e.version, e.hash160);
}
function hy(e) {
  const [t, n, r] = e.split(/\.|::/);
  return N4(t, n, r);
}
function $c(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return B4(t, n);
  } else
    return _4(e);
}
function j4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return V4(t, n);
  } else
    return R4(e);
}
function R4(e) {
  const t = ki(e);
  return { type: Jt.PrincipalStandard, value: Cp(t) };
}
function z4(e) {
  return { type: Jt.PrincipalStandard, value: Cp(e) };
}
function V4(e, t) {
  const n = ki(e), r = Lo(t);
  return U1(n, r);
}
function U1(e, t) {
  if (ca(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Jt.PrincipalContract,
    value: `${Cp(e)}.${t.content}`
  };
}
function X4(e) {
  return { type: Jt.ResponseErr, value: e };
}
function G4(e) {
  return { type: Jt.ResponseOk, value: e };
}
const q4 = (e) => ({ type: Jt.StringASCII, value: e }), K4 = (e) => ({ type: Jt.StringUTF8, value: e });
function Y4(e) {
  for (const t in e)
    if (!p$(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Jt.Tuple, value: e };
}
function Vo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new yn(tn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new yn(e) : t = e;
  switch (t.readUInt8Enum(Qn, (r) => {
    throw new $r(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Qn.int:
      return x4(zf(t.readBytes(16)));
    case Qn.uint:
      return k4(t.readBytes(16));
    case Qn.buffer:
      const r = t.readUInt32BE();
      return b4(t.readBytes(r));
    case Qn.true:
      return m4();
    case Qn.false:
      return w4();
    case Qn.address:
      const s = rc(t);
      return z4(s);
    case Qn.contract:
      const o = rc(t), i = co(t);
      return U1(o, i);
    case Qn.ok:
      return G4(Vo(t));
    case Qn.err:
      return X4(Vo(t));
    case Qn.none:
      return T1();
    case Qn.some:
      return N1(Vo(t));
    case Qn.list:
      const a = t.readUInt32BE(), u = [];
      for (let S = 0; S < a; S++)
        u.push(Vo(t));
      return v4(u);
    case Qn.tuple:
      const d = t.readUInt32BE(), f = {};
      for (let S = 0; S < d; S++) {
        const L = co(t).content;
        if (L === void 0)
          throw new $r('"content" is undefined');
        f[L] = Vo(t);
      }
      return Y4(f);
    case Qn.ascii:
      const l = t.readUInt32BE(), g = Kx(t.readBytes(l));
      return q4(g);
    case Qn.utf8:
      const w = t.readUInt32BE(), k = ol(t.readBytes(w));
      return K4(k);
    default:
      throw new $r("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Jo(e, t) {
  return Rn([vp(e), t]);
}
function W4(e) {
  return new Uint8Array([vp(e.type)]);
}
function J4(e) {
  return e.type === Jt.OptionalNone ? new Uint8Array([vp(e.type)]) : Jo(e.type, Go(e.value));
}
function Z4(e) {
  const t = new Uint8Array(4);
  return Ki(t, Math.ceil(e.value.length / 2), 0), Jo(e.type, Yo(t, tn(e.value)));
}
function Q4(e) {
  const t = ep(zx(BigInt(e.value), BigInt(p3)), x1);
  return Jo(e.type, t);
}
function e$(e) {
  const t = ep(BigInt(e.value), x1);
  return Jo(e.type, t);
}
function t$(e) {
  return Jo(e.type, cl(ki(e.value)));
}
function n$(e) {
  const [t, n] = g$(e.value);
  return Jo(e.type, Yo(cl(ki(t)), oc(Lo(n))));
}
function r$(e) {
  return Jo(e.type, Go(e.value));
}
function o$(e) {
  const t = [], n = new Uint8Array(4);
  Ki(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = Go(r);
    t.push(s);
  }
  return Jo(e.type, Rn(t));
}
function s$(e) {
  const t = [], n = new Uint8Array(4);
  Ki(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = Lo(s);
    t.push(oc(o));
    const i = Go(e.value[s]);
    t.push(i);
  }
  return Jo(e.type, Rn(t));
}
function D1(e, t) {
  const n = [], r = t == "ascii" ? qx(e.value) : ca(e.value), s = new Uint8Array(4);
  return Ki(s, r.length, 0), n.push(s), n.push(r), Jo(e.type, Rn(n));
}
function i$(e) {
  return D1(e, "ascii");
}
function a$(e) {
  return D1(e, "utf8");
}
function yh(e) {
  return ft(Go(e));
}
function Go(e) {
  switch (e.type) {
    case Jt.BoolTrue:
    case Jt.BoolFalse:
      return W4(e);
    case Jt.OptionalNone:
    case Jt.OptionalSome:
      return J4(e);
    case Jt.Buffer:
      return Z4(e);
    case Jt.UInt:
      return e$(e);
    case Jt.Int:
      return Q4(e);
    case Jt.PrincipalStandard:
      return t$(e);
    case Jt.PrincipalContract:
      return n$(e);
    case Jt.ResponseOk:
    case Jt.ResponseErr:
      return r$(e);
    case Jt.List:
      return o$(e);
    case Jt.Tuple:
      return s$(e);
    case Jt.StringASCII:
      return i$(e);
    case Jt.StringUTF8:
      return a$(e);
    default:
      throw new Da("Unable to serialize. Invalid Clarity Value.");
  }
}
const c$ = (e) => e.length % 2 ? `0${e}` : e, l$ = (e, t) => e.padEnd(t, "0"), F1 = (e, t) => e ? ca(e).length > t : !1;
function mh(e) {
  return m1(e);
}
const qc = (e) => z3(Sp(e)), Lp = (e) => ft(y4(e)), u$ = (e) => ft(qc(e)), d$ = (e) => {
  const t = qc(e), n = Yo(new Uint8Array([0]), new Uint8Array([t.length]), t), r = qc(n);
  return ft(r);
}, f$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = qc(r);
  return ft(s);
}, h$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = Sp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Rn(o), a = qc(i);
  return ft(a);
};
function p$(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function g$(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = E1.create(Sp, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function hc(e) {
  return e = typeof e == "string" ? tn(e) : e, {
    type: Ze.PublicKey,
    data: e
  };
}
function y$(e, t, n = Nn.Compressed) {
  const r = Zx(t), s = new Zr(gg(r.r), gg(r.s)), o = zt.fromSignature(e, s, r.recoveryId), i = n === Nn.Compressed;
  return o.toHex(i);
}
function m$(e) {
  return typeof e == "string" ? e : ft(e);
}
const Tp = m$;
function j1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === Jx;
}
function pc(e) {
  return !Tp(e).startsWith("04");
}
function w$(e) {
  e = tp(e);
  const t = j1(e);
  return ft(sl(e.slice(0, 32), t));
}
function b$(e) {
  return zt.fromHex(Tp(e)).toHex(!0);
}
function S$(e) {
  return zt.fromHex(Tp(e)).toHex(!1);
}
function x$(e, t) {
  e = tp(e);
  const [n, r] = ed(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return rl(r, 1) + Zr.fromHex(n).toCompactHex();
}
function Np() {
  return {
    type: Ze.MessageSignature,
    data: ft(new Uint8Array(ud))
  };
}
function R1(e, t, n, r) {
  const s = Ip(0, e, 1, [hc(t)]).hash160, o = pc(t) ? Nn.Compressed : Nn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: xr(n),
    fee: xr(r),
    keyEncoding: o,
    signature: Np()
  };
}
function Kc(e) {
  return "signature" in e;
}
function py(e) {
  return e === fn.P2SH || e === fn.P2WSH;
}
function k$(e) {
  return e === fn.P2SHNonSequential || e === fn.P2WSHNonSequential;
}
function gy(e) {
  const t = mh(e);
  return t.nonce = 0, t.fee = 0, Kc(t) ? t.signature = Np() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function v$(e) {
  const t = [
    e.hashMode,
    tn(e.signer),
    mi(e.nonce, 8),
    mi(e.fee, 8),
    e.keyEncoding,
    $p(e.signature)
  ];
  return Rn(t);
}
function A$(e) {
  const t = [
    e.hashMode,
    tn(e.signer),
    mi(e.nonce, 8),
    mi(e.fee, 8)
  ], n = Ap(e.fields);
  t.push(Ep(n));
  const r = new Uint8Array(2);
  return ek(r, e.signaturesRequired, 0), t.push(r), Rn(t);
}
function E$(e, t) {
  const n = ft(t.readBytes(20)), r = BigInt(`0x${ft(t.readBytes(8))}`), s = BigInt(`0x${ft(t.readBytes(8))}`), o = t.readUInt8Enum(Nn, (a) => {
    throw new $r(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === fn.P2WPKH && o != Nn.Compressed)
    throw new $r("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = hh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function $$(e, t) {
  const n = ft(t.readBytes(20)), r = BigInt("0x" + ft(t.readBytes(8))), s = BigInt("0x" + ft(t.readBytes(8))), o = P1(t, Ze.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ze.PublicKey:
        pc(d.contents.data) || (i = !0);
        break;
      case Ze.MessageSignature:
        if (d.pubKeyEncoding === Nn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Di("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === fn.P2WSH || e === fn.P2WSHNonSequential))
    throw new Di("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function Wd(e) {
  return Kc(e) ? v$(e) : A$(e);
}
function Jd(e) {
  const t = e.readUInt8Enum(fn, (n) => {
    throw new $r(`Could not parse ${n} as AddressHashMode`);
  });
  return t === fn.P2PKH || t === fn.P2WPKH ? E$(t, e) : $$(t, e);
}
function z1(e, t, n, r) {
  const o = e + ft(new Uint8Array([t])) + ft(mi(n, 8)) + ft(mi(r, 8));
  if (tn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Lp(tn(o));
}
function V1(e, t, n) {
  const r = 33 + ud, s = pc(t.data) ? Nn.Compressed : Nn.Uncompressed, o = e + c$(s.toString(16)) + n, i = tn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Lp(i);
}
function I$(e, t, n, r, s) {
  const o = z1(e, t, n, r), i = x$(s, o), a = hc(w$(s)), u = V1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function X1(e, t, n, r, s, o) {
  const i = z1(e, t, n, r), a = hc(y$(i, o, s)), u = V1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function C$() {
  const e = R1(fn.P2PKH, "", 0, 0);
  return e.signer = A4().hash160, e.keyEncoding = Nn.Compressed, e.signature = Np(), e;
}
function yy(e, t, n) {
  return Kc(e) ? L$(e, t, n) : T$(e, t, n);
}
function L$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = X1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = Ip(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Di(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function T$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case Ze.PublicKey:
        pc(u.contents.data) || (o = !0), r.push(u.contents);
        break;
      case Ze.MessageSignature:
        u.pubKeyEncoding === Nn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = X1(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents.data);
        if (py(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Di("Too many signatures");
        break;
    }
  if (py(e.hashMode) && i !== e.signaturesRequired || k$(e.hashMode) && i < e.signaturesRequired)
    throw new Di("Incorrect number of signatures");
  if (o && (e.hashMode === fn.P2WSH || e.hashMode === fn.P2WSHNonSequential))
    throw new Di("Uncompressed keys are not allowed in this hash mode");
  const a = Ip(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Di(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function G1(e) {
  return {
    authType: On.Standard,
    spendingCondition: e
  };
}
function q1(e, t) {
  return {
    authType: On.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || R1(fn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function my(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case On.Standard:
        return G1(gy(e.spendingCondition));
      case On.Sponsored:
        return q1(gy(e.spendingCondition), C$());
      default:
        throw new Pu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function N$(e, t) {
  switch (e.authType) {
    case On.Standard:
      return yy(e.spendingCondition, t, On.Standard);
    case On.Sponsored:
      return yy(e.spendingCondition, t, On.Standard);
    default:
      throw new Pu("Invalid origin auth type");
  }
}
function B$(e, t) {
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
function _$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: xr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function M$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: xr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function P$(e, t) {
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
function H$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case On.Standard:
      t.push(Wd(e.spendingCondition));
      break;
    case On.Sponsored:
      t.push(Wd(e.spendingCondition)), t.push(Wd(e.sponsorSpendingCondition));
      break;
  }
  return Rn(t);
}
function O$(e) {
  const t = e.readUInt8Enum(On, (r) => {
    throw new $r(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case On.Standard:
      return n = Jd(e), G1(n);
    case On.Sponsored:
      n = Jd(e);
      const r = Jd(e);
      return q1(n, r);
  }
}
class U$ {
  constructor({ auth: t, payload: n, postConditions: r = Ap([]), postConditionMode: s = Mu.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = d3(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: xr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Gr.Any;
  }
  signBegin() {
    const t = mh(this);
    return t.auth = my(t.auth), t.txid();
  }
  verifyBegin() {
    const t = mh(this);
    return t.auth = my(t.auth), t.txid();
  }
  verifyOrigin() {
    return N$(this.auth, this.verifyBegin());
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
    const n = typeof t == "object" && "type" in t ? t : hc(t), r = this.auth.spendingCondition;
    if (r && !Kc(r)) {
      const s = pc(n.data);
      r.fields.push(Fa(s ? Nn.Compressed : Nn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = I$(n, r, t.fee, t.nonce, s);
    if (Kc(t))
      t.signature = dh(o);
    else {
      const a = j1(s);
      t.fields.push(Fa(a ? Nn.Compressed : Nn.Uncompressed, dh(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return Lp(t);
  }
  setSponsor(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Pu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = P$(this.auth, t);
  }
  setFee(t) {
    this.auth = B$(this.auth, t);
  }
  setNonce(t) {
    this.auth = _$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Pu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = M$(this.auth, t);
  }
  serialize() {
    return ft(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Da('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Da('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Da('"auth" is undefined');
    if (this.payload === void 0)
      throw new Da('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Ki(n, this.chainId, 0), t.push(n), t.push(H$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Ep(this.postConditions)), t.push(O1(this.payload)), Rn(t);
  }
}
function D$(e) {
  const t = Dr(e, yn) ? e : new yn(e), n = t.readUInt8Enum(na, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = O$(t), o = t.readUInt8Enum(Gr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = t.readUInt8Enum(Mu, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = P1(t, Ze.PostCondition), u = U4(t), d = new U$({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: u,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const wy = BigInt("18446744073709551615");
function Zd(e) {
  const t = xr(e);
  if (t < 0n || t > wy)
    throw new RangeError(`Post-condition amount must be between 0 and ${wy} (u64 max), received: ${t}`);
  return t;
}
var wh;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(wh || (wh = {}));
var bh;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(bh || (bh = {}));
function F$(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Ze.PostCondition,
        conditionType: vn.STX,
        principal: e.address === "origin" ? { type: Ze.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        amount: Zd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Ze.PostCondition,
        conditionType: vn.Fungible,
        principal: e.address === "origin" ? { type: Ze.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        amount: Zd(e.amount),
        asset: hy(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Ze.PostCondition,
        conditionType: vn.NonFungible,
        principal: e.address === "origin" ? { type: Ze.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        asset: hy(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Ze.PostCondition,
        conditionType: vn.Staking,
        principal: e.address === "origin" ? { type: Ze.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: Hl(e.condition),
        amount: Zd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Ze.PostCondition,
        conditionType: vn.PoX,
        principal: e.address === "origin" ? { type: Ze.Principal, prefix: Lr.Origin } : $c(e.address),
        conditionCode: j$(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function Hl(e) {
  return wh[e];
}
function j$(e) {
  return bh[e];
}
function K1(e) {
  const t = F$(e);
  return H4(t);
}
function R$(e, t, n) {
  return _p(Y1(e), n);
}
function Y1(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Yc(r);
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
    return BigInt(`0x${X$(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Bp(e, t = 8) {
  return (typeof e == "bigint" ? e : Y1(e)).toString(16).padStart(t * 2, "0");
}
function _p(e, t = 16) {
  const n = Bp(e, t);
  return Yc(n);
}
function z$(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const V$ = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function X$(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += V$[n];
  return t;
}
function Yc(e) {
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
function Mp(e) {
  return new TextEncoder().encode(e);
}
function G$(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function q$(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function by(e) {
  if (e.some(q$))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Pp(...e) {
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
function bs(e) {
  return Pp(...e.map((t) => typeof t == "number" ? by([t]) : t instanceof Array ? by(t) : t));
}
function hd(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var Sh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Sh || (Sh = {}));
Sh.Mainnet;
const K$ = 128, Y$ = 128, W1 = 16;
var xh;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(xh || (xh = {}));
var Sy;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Sy || (Sy = {}));
var xy;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(xy || (xy = {}));
var ko;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(ko || (ko = {}));
const Qd = ["onChainOnly", "offChainOnly", "any"];
Qd[0] + "", ko.OnChainOnly, Qd[1] + "", ko.OffChainOnly, Qd[2] + "", ko.Any, ko.OnChainOnly + "", ko.OnChainOnly, ko.OffChainOnly + "", ko.OffChainOnly, ko.Any + "", ko.Any;
var kh;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(kh || (kh = {}));
kh.Mainnet;
var ky;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(ky || (ky = {}));
var Pi;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Pi || (Pi = {}));
var vy;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(vy || (vy = {}));
var Ay;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Ay || (Ay = {}));
var Ey;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ey || (Ey = {}));
var $y;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})($y || ($y = {}));
var Iy;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Iy || (Iy = {}));
var Cy;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Cy || (Cy = {}));
var vh;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(vh || (vh = {}));
var Ly;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ly || (Ly = {}));
var Ty;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Ty || (Ty = {}));
function Ah(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function W$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function J1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function J$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Ah(e.outputLen), Ah(e.blockLen);
}
function Z$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Q$(e, t) {
  J1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ef = {
  number: Ah,
  bool: W$,
  bytes: J1,
  hash: J$,
  exists: Z$,
  output: Q$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const tf = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Fo = (e, t) => e << 32 - t | e >>> t, e8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!e8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function t8(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Z1(e) {
  if (typeof e == "string" && (e = t8(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let n8 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ha(e) {
  const t = (r) => e().update(Z1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function r8(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
let Hp = class extends n8 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = tf(this.buffer);
  }
  update(t) {
    ef.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Z1(t);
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
    ef.exists(this), ef.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    r8(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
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
};
const o8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Q1 = Uint8Array.from({ length: 16 }, (e, t) => t), s8 = Q1.map((e) => (9 * e + 5) % 16);
let Op = [Q1], Up = [s8];
for (let e = 0; e < 4; e++)
  for (let t of [Op, Up])
    t.push(t[e].map((n) => o8[n]));
const eS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), i8 = Op.map((e, t) => e.map((n) => eS[t][n])), a8 = Up.map((e, t) => e.map((n) => eS[t][n])), c8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), l8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ol = (e, t) => e << t | e >>> 32 - t;
function Ny(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Ul = new Uint32Array(16);
let u8 = class extends Hp {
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
      Ul[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const k = 4 - w, S = c8[w], L = l8[w], U = Op[w], D = Up[w], A = i8[w], E = a8[w];
      for (let N = 0; N < 16; N++) {
        const X = Ol(r + Ny(w, o, a, d) + Ul[U[N]] + S, A[N]) + l | 0;
        r = l, l = d, d = Ol(a, 10) | 0, a = o, o = X;
      }
      for (let N = 0; N < 16; N++) {
        const X = Ol(s + Ny(k, i, u, f) + Ul[D[N]] + L, E[N]) + g | 0;
        s = g, g = f, f = Ol(u, 10) | 0, u = i, i = X;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Ul.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
ha(() => new u8());
const d8 = (e, t, n) => e & t ^ ~e & n, f8 = (e, t, n) => e & t ^ e & n ^ t & n, h8 = new Uint32Array([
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
]), Gs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), qs = new Uint32Array(64);
let tS = class extends Hp {
  constructor() {
    super(64, 32, 8, !1), this.A = Gs[0] | 0, this.B = Gs[1] | 0, this.C = Gs[2] | 0, this.D = Gs[3] | 0, this.E = Gs[4] | 0, this.F = Gs[5] | 0, this.G = Gs[6] | 0, this.H = Gs[7] | 0;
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
      qs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = qs[l - 15], w = qs[l - 2], k = Fo(g, 7) ^ Fo(g, 18) ^ g >>> 3, S = Fo(w, 17) ^ Fo(w, 19) ^ w >>> 10;
      qs[l] = S + qs[l - 7] + k + qs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Fo(a, 6) ^ Fo(a, 11) ^ Fo(a, 25), w = f + g + d8(a, u, d) + h8[l] + qs[l] | 0, S = (Fo(r, 2) ^ Fo(r, 13) ^ Fo(r, 22)) + f8(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    qs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, p8 = class extends tS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
ha(() => new tS());
ha(() => new p8());
const Dl = BigInt(2 ** 32 - 1), Eh = BigInt(32);
function nS(e, t = !1) {
  return t ? { h: Number(e & Dl), l: Number(e >> Eh & Dl) } : { h: Number(e >> Eh & Dl) | 0, l: Number(e & Dl) | 0 };
}
function g8(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = nS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const y8 = (e, t) => BigInt(e >>> 0) << Eh | BigInt(t >>> 0), m8 = (e, t, n) => e >>> n, w8 = (e, t, n) => e << 32 - n | t >>> n, b8 = (e, t, n) => e >>> n | t << 32 - n, S8 = (e, t, n) => e << 32 - n | t >>> n, x8 = (e, t, n) => e << 64 - n | t >>> n - 32, k8 = (e, t, n) => e >>> n - 32 | t << 64 - n, v8 = (e, t) => t, A8 = (e, t) => e, E8 = (e, t, n) => e << n | t >>> 32 - n, $8 = (e, t, n) => t << n | e >>> 32 - n, I8 = (e, t, n) => t << n - 32 | e >>> 64 - n, C8 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function L8(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const T8 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), N8 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, B8 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), _8 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, M8 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), P8 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ot = {
  fromBig: nS,
  split: g8,
  toBig: y8,
  shrSH: m8,
  shrSL: w8,
  rotrSH: b8,
  rotrSL: S8,
  rotrBH: x8,
  rotrBL: k8,
  rotr32H: v8,
  rotr32L: A8,
  rotlSH: E8,
  rotlSL: $8,
  rotlBH: I8,
  rotlBL: C8,
  add: L8,
  add3L: T8,
  add3H: N8,
  add4L: B8,
  add4H: _8,
  add5H: P8,
  add5L: M8
}, [H8, O8] = Ot.split([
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
].map((e) => BigInt(e))), Ks = new Uint32Array(80), Ys = new Uint32Array(80);
let pd = class extends Hp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: k, Hh: S, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ks[A] = t.getUint32(n), Ys[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Ks[A - 15] | 0, N = Ys[A - 15] | 0, X = Ot.rotrSH(E, N, 1) ^ Ot.rotrSH(E, N, 8) ^ Ot.shrSH(E, N, 7), re = Ot.rotrSL(E, N, 1) ^ Ot.rotrSL(E, N, 8) ^ Ot.shrSL(E, N, 7), R = Ks[A - 2] | 0, M = Ys[A - 2] | 0, b = Ot.rotrSH(R, M, 19) ^ Ot.rotrBH(R, M, 61) ^ Ot.shrSH(R, M, 6), _ = Ot.rotrSL(R, M, 19) ^ Ot.rotrBL(R, M, 61) ^ Ot.shrSL(R, M, 6), W = Ot.add4L(re, _, Ys[A - 7], Ys[A - 16]), z = Ot.add4H(W, X, b, Ks[A - 7], Ks[A - 16]);
      Ks[A] = z | 0, Ys[A] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: k, Gh: S, Gl: L, Hh: U, Hl: D } = this;
    for (let A = 0; A < 80; A++) {
      const E = Ot.rotrSH(l, g, 14) ^ Ot.rotrSH(l, g, 18) ^ Ot.rotrBH(l, g, 41), N = Ot.rotrSL(l, g, 14) ^ Ot.rotrSL(l, g, 18) ^ Ot.rotrBL(l, g, 41), X = l & w ^ ~l & S, re = g & k ^ ~g & L, R = Ot.add5L(D, N, re, O8[A], Ys[A]), M = Ot.add5H(R, U, E, X, H8[A], Ks[A]), b = R | 0, _ = Ot.rotrSH(r, s, 28) ^ Ot.rotrBH(r, s, 34) ^ Ot.rotrBH(r, s, 39), W = Ot.rotrSL(r, s, 28) ^ Ot.rotrBL(r, s, 34) ^ Ot.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, q = s & i ^ s & u ^ i & u;
      U = S | 0, D = L | 0, S = w | 0, L = k | 0, w = l | 0, k = g | 0, { h: l, l: g } = Ot.add(d | 0, f | 0, M | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Ot.add3L(b, W, q);
      r = Ot.add3H(J, M, _, z), s = J | 0;
    }
    ({ h: r, l: s } = Ot.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ot.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ot.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ot.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ot.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: k } = Ot.add(this.Fh | 0, this.Fl | 0, w | 0, k | 0), { h: S, l: L } = Ot.add(this.Gh | 0, this.Gl | 0, S | 0, L | 0), { h: U, l: D } = Ot.add(this.Hh | 0, this.Hl | 0, U | 0, D | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, k, S, L, U, D);
  }
  roundClean() {
    Ks.fill(0), Ys.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, U8 = class extends pd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, D8 = class extends pd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, F8 = class extends pd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ha(() => new pd());
ha(() => new U8());
ha(() => new D8());
ha(() => new F8());
function j8(e, t, n) {
  const s = K$;
  if (r5(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: xh.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var sr;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(sr || (sr = {}));
let R8 = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, rS = class extends R8 {
  constructor(t) {
    super(t);
  }
};
function gd(e) {
  const t = [];
  return t.push(Yc(Bp(e.version, 1))), t.push(Yc(e.hash160)), bs(t);
}
function z8(e) {
  const t = [];
  return t.push(e.prefix), t.push(gd(e.address)), e.prefix === vh.Contract && t.push(Wc(e.contractName)), bs(t);
}
function Wc(e) {
  const t = [], n = Mp(e.content), r = n.byteLength;
  return t.push(Yc(Bp(r, e.lengthPrefixBytes))), t.push(n), bs(t);
}
function V8(e) {
  const t = [];
  return t.push(gd(e.address)), t.push(Wc(e.contractName)), t.push(Wc(e.assetName)), bs(t);
}
function oS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(z8(e.principal)), (e.conditionType === Pi.Fungible || e.conditionType === Pi.NonFungible) && t.push(V8(e.assetInfo)), e.conditionType === Pi.NonFungible && t.push(wi(e.assetName)), t.push(e.conditionCode), e.conditionType === Pi.STX || e.conditionType === Pi.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new rS("The post-condition amount may not be larger than 8 bytes");
    t.push(R$(e.amount, !1, 8));
  }
  return bs(t);
}
function Zo(e, t) {
  return bs([e, t]);
}
function X8(e) {
  return new Uint8Array([e.type]);
}
function G8(e) {
  return e.type === sr.OptionalNone ? new Uint8Array([e.type]) : Zo(e.type, wi(e.value));
}
function q8(e) {
  const t = new Uint8Array(4);
  return hd(t, e.buffer.length, 0), Zo(e.type, Pp(t, e.buffer));
}
function K8(e) {
  const t = _p(z$(e.value, BigInt(Y$)), W1);
  return Zo(e.type, t);
}
function Y8(e) {
  const t = _p(e.value, W1);
  return Zo(e.type, t);
}
function W8(e) {
  return Zo(e.type, gd(e.address));
}
function J8(e) {
  return Zo(e.type, Pp(gd(e.address), Wc(e.contractName)));
}
function Z8(e) {
  return Zo(e.type, wi(e.value));
}
function Q8(e) {
  const t = [], n = new Uint8Array(4);
  hd(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = wi(r);
    t.push(s);
  }
  return Zo(e.type, bs(t));
}
function e5(e) {
  const t = [], n = new Uint8Array(4);
  hd(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = j8(s);
    t.push(Wc(o));
    const i = wi(e.data[s]);
    t.push(i);
  }
  return Zo(e.type, bs(t));
}
function sS(e, t) {
  const n = [], r = t == "ascii" ? G$(e.data) : Mp(e.data), s = new Uint8Array(4);
  return hd(s, r.length, 0), n.push(s), n.push(r), Zo(e.type, bs(n));
}
function t5(e) {
  return sS(e, "ascii");
}
function n5(e) {
  return sS(e, "utf8");
}
function wi(e) {
  switch (e.type) {
    case sr.BoolTrue:
    case sr.BoolFalse:
      return X8(e);
    case sr.OptionalNone:
    case sr.OptionalSome:
      return G8(e);
    case sr.Buffer:
      return q8(e);
    case sr.UInt:
      return Y8(e);
    case sr.Int:
      return K8(e);
    case sr.PrincipalStandard:
      return W8(e);
    case sr.PrincipalContract:
      return J8(e);
    case sr.ResponseOk:
    case sr.ResponseErr:
      return Z8(e);
    case sr.List:
      return Q8(e);
    case sr.Tuple:
      return e5(e);
    case sr.StringASCII:
      return t5(e);
    case sr.StringUTF8:
      return n5(e);
    default:
      throw new rS("Unable to serialize. Invalid Clarity Value.");
  }
}
const r5 = (e, t) => e ? Mp(e).length > t : !1, o5 = "connect-ui";
let pu, iS, qr = !1, $h = !1;
const ms = (e, t = "") => () => {
}, s5 = (e, t) => () => {
}, i5 = "{visibility:hidden}.hydrated{visibility:inherit}", By = {}, a5 = "http://www.w3.org/2000/svg", c5 = "http://www.w3.org/1999/xhtml", l5 = (e) => e != null, Dp = (e) => (e = typeof e, e === "object" || e === "function");
function aS(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const Bt = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Dp(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Ih(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const u = Ih(e, null);
  return u.$attrs$ = t, i.length > 0 && (u.$children$ = i), u;
}, Ih = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, u5 = {}, d5 = (e) => e && e.$tag$ === u5, f5 = (e, t) => e != null && !Dp(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, h5 = (e) => gc(e).$hostElement$, p5 = (e, t, n) => {
  const r = Sr.ce(t, n);
  return e.dispatchEvent(r), r;
}, _y = /* @__PURE__ */ new WeakMap(), g5 = (e, t, n) => {
  let r = Hu.get(e);
  P5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Hu.set(e, r);
}, y5 = (e, t, n, r) => {
  var s;
  let o = cS(t);
  const i = Hu.get(o);
  if (e = e.nodeType === 11 ? e : qo, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = _y.get(e), u;
      if (a || _y.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          u = qo.createElement("style"), u.innerHTML = i;
          const d = (s = Sr.$nonce$) !== null && s !== void 0 ? s : aS(qo);
          d != null && u.setAttribute("nonce", d), e.insertBefore(u, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, m5 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = ms("attachStyles", t.$tagName$), o = y5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, cS = (e, t) => "sc-" + e.$tagName$, My = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = Hy(e, t), a = t.toLowerCase();
    if (t === "class") {
      const u = e.classList, d = Py(n), f = Py(r);
      u.remove(...d.filter((l) => l && !f.includes(l))), u.add(...f.filter((l) => l && !d.includes(l)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : Hy(yd, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && Sr.rel(e, t, n, !1), r && Sr.ael(e, t, r, !1);
    else {
      const u = Dp(r);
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
}, w5 = /\s/, Py = (e) => e ? e.split(w5) : [], lS = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || By, i = t.$attrs$ || By;
  for (r in o)
    r in i || My(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    My(s, r, o[r], i[r], n, t.$flags$);
}, Fp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = qo.createTextNode(s.$text$);
  else {
    if (qr || (qr = s.$tag$ === "svg"), i = s.$elm$ = qo.createElementNS(qr ? a5 : c5, s.$tag$), qr && s.$tag$ === "foreignObject" && (qr = !1), lS(null, s, qr), l5(pu) && i["s-si"] !== pu && i.classList.add(i["s-si"] = pu), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Fp(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? qr = !1 : i.tagName === "foreignObject" && (qr = !0);
  }
  return i;
}, uS = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === iS && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Fp(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, dS = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, b5 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], u = t[i], d = r.length - 1, f = r[0], l = r[d], g;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : u == null ? u = t[--i] : f == null ? f = r[++o] : l == null ? l = r[--d] : Fl(a, f) ? (_c(a, f), a = t[++s], f = r[++o]) : Fl(u, l) ? (_c(u, l), u = t[--i], l = r[--d]) : Fl(a, l) ? (_c(a, l), e.insertBefore(a.$elm$, u.$elm$.nextSibling), a = t[++s], l = r[--d]) : Fl(u, f) ? (_c(u, f), e.insertBefore(u.$elm$, a.$elm$), u = t[--i], f = r[++o]) : (g = Fp(t && t[o], n, o), f = r[++o], g && a.$elm$.parentNode.insertBefore(g, a.$elm$));
  s > i ? uS(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && dS(t, s, i);
}, Fl = (e, t) => e.$tag$ === t.$tag$, _c = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (qr = o === "svg" ? !0 : o === "foreignObject" ? !1 : qr, lS(e, t, qr), r !== null && s !== null ? b5(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), uS(n, null, t, s, 0, s.length - 1)) : r !== null && dS(r, 0, r.length - 1), qr && o === "svg" && (qr = !1)) : e.$text$ !== i && (n.data = i);
}, S5 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || Ih(null, null), s = d5(t) ? t : Bt(null, null, t);
  iS = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, pu = n["s-sc"], _c(r, s);
}, fS = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, jp = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return fS(e, e.$ancestorComponent$), O5(() => x5(e, t));
}, x5 = (e, t) => {
  const n = ms("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), E5(s, () => k5(e, r, t));
}, k5 = async (e, t, n) => {
  const r = e.$hostElement$, s = ms("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && m5(e);
  const i = ms("render", e.$cmpMeta$.$tagName$);
  v5(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], u = () => A5(e);
    a.length === 0 ? u() : (Promise.all(a).then(u), e.$flags$ |= 4, a.length = 0);
  }
}, v5 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, S5(e, t);
  } catch (r) {
    Jc(r, e.$hostElement$);
  }
  return null;
}, A5 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = ms("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, pS(n), r(), e.$onReadyResolve$(n), s || hS()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && zp(() => jp(e, !1)), e.$flags$ &= -517;
}, hS = (e) => {
  pS(qo.documentElement), zp(() => p5(yd, "appload", { detail: { namespace: o5 } }));
}, E5 = (e, t) => e && e.then ? e.then(t) : t(), pS = (e) => e.classList.add("hydrated"), $5 = (e, t) => gc(e).$instanceValues$.get(t), I5 = (e, t, n, r) => {
  const s = gc(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = f5(n, r.$members$[t][0]);
  const u = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !u;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && jp(s, !1));
}, gS = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return $5(this, o);
        },
        set(a) {
          I5(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, u) {
        Sr.jmp(() => {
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
}, C5 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = M5(n), s.then) {
        const u = s5();
        s = await s, u();
      }
      s.isProxied || (gS(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = ms("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (u) {
        Jc(u);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const u = cS(n);
      if (!Hu.has(u)) {
        const d = ms("registerStyles", n.$tagName$);
        g5(u, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => jp(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, L5 = (e) => {
  if (!(Sr.$flags$ & 1)) {
    const t = gc(e), n = t.$cmpMeta$, r = ms("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            fS(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), C5(e, t, n);
    }
    r();
  }
}, T5 = (e) => {
  Sr.$flags$ & 1 || gc(e);
}, N5 = (e, t = {}) => {
  var n;
  const r = ms(), s = [], o = t.exclude || [], i = yd.customElements, a = qo.head, u = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ qo.createElement("style"), f = [];
  let l, g = !0;
  Object.assign(Sr, t), Sr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", qo.baseURI).href, e.map((w) => {
    w[1].map((k) => {
      const S = {
        $flags$: k[0],
        $tagName$: k[1],
        $members$: k[2],
        $listeners$: k[3]
      };
      S.$members$ = k[2];
      const L = S.$tagName$, U = class extends HTMLElement {
        // StencilLazyHost
        constructor(D) {
          super(D), D = this, _5(D, S), S.$flags$ & 1 && D.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), g ? f.push(this) : Sr.jmp(() => L5(this));
        }
        disconnectedCallback() {
          Sr.jmp(() => T5(this));
        }
        componentOnReady() {
          return gc(this).$onReadyPromise$;
        }
      };
      S.$lazyBundleId$ = w[0], !o.includes(L) && !i.get(L) && (s.push(L), i.define(L, gS(
        U,
        S,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + i5, d.setAttribute("data-styles", "");
    const w = (n = Sr.$nonce$) !== null && n !== void 0 ? n : aS(qo);
    w != null && d.setAttribute("nonce", w), a.insertBefore(d, u ? u.nextSibling : a.firstChild);
  }
  g = !1, f.length ? f.map((w) => w.connectedCallback()) : Sr.jmp(() => l = setTimeout(hS, 30)), r();
}, Rp = /* @__PURE__ */ new WeakMap(), gc = (e) => Rp.get(e), B5 = (e, t) => Rp.set(t.$lazyInstance$ = e, t), _5 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Rp.set(e, n);
}, Hy = (e, t) => t in e, Jc = (e, t) => (0, console.error)(e, t), nf = /* @__PURE__ */ new Map(), M5 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = nf.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (nf.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => lM).then(i, Jc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (nf.set(s, i), i[r]), Jc);
}, Hu = /* @__PURE__ */ new Map(), yd = typeof window < "u" ? window : {}, qo = yd.document || { head: {} }, Sr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, yS = (e) => Promise.resolve(e), P5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Oy = [], mS = [], H5 = (e, t) => (n) => {
  e.push(n), $h || ($h = !0, Sr.$flags$ & 4 ? zp(Ch) : Sr.raf(Ch));
}, Uy = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Jc(n);
    }
  e.length = 0;
}, Ch = () => {
  Uy(Oy), Uy(mS), ($h = Oy.length > 0) && Sr.raf(Ch);
}, zp = (e) => yS().then(e), O5 = /* @__PURE__ */ H5(mS), U5 = () => yS(), D5 = (e, t) => typeof window > "u" ? Promise.resolve() : U5().then(() => N5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var F5 = Object.defineProperty, j5 = Object.defineProperties, R5 = Object.getOwnPropertyDescriptors, Ou = Object.getOwnPropertySymbols, wS = Object.prototype.hasOwnProperty, bS = Object.prototype.propertyIsEnumerable, Dy = (e, t, n) => t in e ? F5(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Nr = (e, t) => {
  for (var n in t || (t = {})) wS.call(t, n) && Dy(e, n, t[n]);
  if (Ou) for (var n of Ou(t)) bS.call(t, n) && Dy(e, n, t[n]);
  return e;
}, eo = (e, t) => j5(e, R5(t)), Vp = (e, t) => {
  var n = {};
  for (var r in e) wS.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Ou) for (var r of Ou(e)) t.indexOf(r) < 0 && bS.call(e, r) && (n[r] = e[r]);
  return n;
};
function Xp() {
  return ld(ys()) || window.StacksProvider || window.BlockstackProvider;
}
function md(e) {
  return e ? typeof e == "string" ? ea.fromName(e) : "version" in e ? e : "url" in e ? new th({ url: e.url }) : e.transactionVersion === na.Mainnet ? new th({ url: e.client.baseUrl }) : new nh({ url: e.client.baseUrl }) : new nh();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var z5 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(z5 || {}), V5 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(V5 || {}), Gp = (e) => {
  let t = e;
  if (!t) {
    let n = new Uw(["store_write"], document.location.href);
    t = new eh({ appConfig: n });
  }
  return t;
};
function qp(e) {
  try {
    return Gp(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Kp = (e) => {
  let t = Gp(e).loadUserData().appPrivateKey, n = dr.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function X5(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [ta.Mainnet]: "mainnet", [ta.Testnet]: "testnet" }, a = md(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function G5(e) {
  let t = md(e.network), n = Gp(e.userSession), r = eo(Nr({}, e), { network: t, userSession: n });
  return Nr({ stxAddress: X5(r) }, r);
}
async function SS(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(K1) : n = n.map((r) => ft(oS(r)))), new dr.TokenSigner("ES256k", t).signAsync(eo(Nr({}, e), { postConditions: n }));
}
function xS(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(K1) : t = t.map((n) => ft(oS(n)))), dr.createUnsecuredToken(eo(Nr({}, e), { postConditions: t }));
}
var q5 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, u = tn(a.replace(/^0x/, "")), d = D$(u);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, eo(Nr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, eo(Nr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, K5 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Vp(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((u) => typeof u == "string" ? u : typeof u.type == "string" ? yh(u) : ft(wi(u)));
  if (qp(s)) {
    let { privateKey: u, publicKey: d } = Kp(s), f = eo(Nr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (f.appDetails = r), SS(f, u);
  }
  let a = eo(Nr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (a.appDetails = r), xS(a);
}, Y5 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Vp(t, ["amount", "appDetails", "userSession"]);
  if (qp(s)) {
    let { privateKey: a, publicKey: u } = Kp(s), d = eo(Nr({}, o), { amount: n.toString(10), publicKey: u, txType: "token_transfer" });
    return r && (d.appDetails = r), SS(d, a);
  }
  let i = eo(Nr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), xS(i);
};
async function kS(e, t, n) {
  let r = await t(eo(Nr(Nr({}, G5(e)), e), { network: md(e.network) }));
  return q5({ token: r, options: e }, n);
}
function W5(e, t = Xp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return kS(e, K5, t);
}
function J5(e, t = Xp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return kS(e, Y5, t);
}
function vS(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? eo(Nr({}, e), { message: yh(t), domain: yh(n) }) : eo(Nr({}, e), { message: ft(wi(t)), domain: ft(wi(n)) });
}
async function Z5(e, t) {
  return new dr.TokenSigner("ES256k", t).signAsync(vS(e));
}
async function Q5(e) {
  let t = e, { userSession: n } = t, r = Vp(t, ["userSession"]);
  if (qp(n)) {
    let { privateKey: s, publicKey: o } = Kp(n), i = eo(Nr({}, r), { publicKey: o });
    return Z5(i, s);
  }
  return dr.createUnsecuredToken(vS(e));
}
var e6 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(e6 || {}), AS = "asigna-stx", Fy = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === AS && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(n6(e, t), "*");
}), t6 = { authenticationRequest: async (e) => Fy(e, "authenticationRequest"), transactionRequest: async (e) => Fy(e, "transactionRequest") }, n6 = (e, t) => ({ source: AS, [t]: e }), r6 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = t6);
};
r6();
var o6 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function ES(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = ys(), i = Xp();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    D5();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : o6, u = JE(a), d = document.createElement("connect-modal");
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
var jl = ES(J5), jy = ES(W5);
function bi(e, t, n) {
  return Yp(kr(e, t), n);
}
function kr(e, t) {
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
      const r = a6(BigInt(`0x${Vt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Vt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Ry(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function ll(e, t = 8) {
  return (typeof e == "bigint" ? e : kr(e, !1)).toString(16).padStart(t * 2, "0");
}
function wd(e) {
  return parseInt(e, 16);
}
function Yp(e, t = 16) {
  const n = ll(e, t);
  return bn(n);
}
function s6(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function i6(e, t) {
  return e & BigInt(1) << t;
}
function a6(e, t) {
  return i6(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const c6 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Vt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += c6[n];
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
function yc(e) {
  return new TextEncoder().encode(e);
}
function Wp(e) {
  return new TextDecoder().decode(e);
}
function $S(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function l6(e) {
  return String.fromCharCode.apply(null, e);
}
function u6(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function zy(e) {
  if (e.some(u6))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function ul(...e) {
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
  return ul(...e.map((t) => typeof t == "number" ? zy([t]) : t instanceof Array ? zy(t) : t));
}
var Vy;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Vy || (Vy = {}));
var Xy;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Xy || (Xy = {}));
var Gy;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Gy || (Gy = {}));
const IS = 33, rf = 32;
function d6(e) {
  if (e.length < rf * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + rf * 2), r = e.slice(2 + rf * 2);
  return {
    recoveryId: wd(t),
    r: n,
    s: r
  };
}
function f6(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function h6(e) {
  const t = typeof e == "string" ? bn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function p6(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function g6(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function y6(e, t) {
  return e[t];
}
function m6(e, t, n = 0) {
  return e[n] = t, e;
}
function w6(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function oa(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var Lh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Lh || (Lh = {}));
const b6 = Lh.Mainnet, S6 = 128, x6 = 128, CS = 16, Gi = 32, Th = 80, bd = 65, k6 = 32, v6 = 64, Uu = 34;
var st;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(st || (st = {}));
var Rt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Rt || (Rt = {}));
var Nh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Nh || (Nh = {}));
var Or;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Or || (Or = {}));
const gu = ["onChainOnly", "offChainOnly", "any"], qy = {
  [gu[0]]: Or.OnChainOnly,
  [gu[1]]: Or.OffChainOnly,
  [gu[2]]: Or.Any,
  [Or.OnChainOnly]: Or.OnChainOnly,
  [Or.OffChainOnly]: Or.OffChainOnly,
  [Or.Any]: Or.Any
};
function A6(e) {
  if (e in qy)
    return qy[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${gu.join(", ")}`);
}
var Ko;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ko || (Ko = {}));
Ko.Mainnet;
var Si;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(Si || (Si = {}));
var Ar;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ar || (Ar = {}));
var Un;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Un || (Un = {}));
var Zt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Zt || (Zt = {}));
var ci;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ci || (ci = {}));
var En;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(En || (En = {}));
var sc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(sc || (sc = {}));
var Bh;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Bh || (Bh = {}));
var sa;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(sa || (sa = {}));
var Ky;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ky || (Ky = {}));
var Yy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Yy || (Yy = {}));
function _h(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function E6(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function LS(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function $6(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  _h(e.outputLen), _h(e.blockLen);
}
function I6(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function C6(e, t) {
  LS(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ji = {
  number: _h,
  bool: E6,
  bytes: LS,
  hash: $6,
  exists: I6,
  output: C6
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const of = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), jo = (e, t) => e << 32 - t | e >>> t, L6 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!L6)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function T6(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Jp(e) {
  if (typeof e == "string" && (e = T6(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let TS = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function pa(e) {
  const t = (r) => e().update(Jp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function N6(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
class Zp extends TS {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = of(this.buffer);
  }
  update(t) {
    ji.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Jp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = of(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ji.exists(this), ji.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    N6(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = of(t), u = this.outputLen;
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
const B6 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), NS = Uint8Array.from({ length: 16 }, (e, t) => t), _6 = NS.map((e) => (9 * e + 5) % 16);
let Qp = [NS], e0 = [_6];
for (let e = 0; e < 4; e++)
  for (let t of [Qp, e0])
    t.push(t[e].map((n) => B6[n]));
const BS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), M6 = Qp.map((e, t) => e.map((n) => BS[t][n])), P6 = e0.map((e, t) => e.map((n) => BS[t][n])), H6 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), O6 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Rl = (e, t) => e << t | e >>> 32 - t;
function Wy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const zl = new Uint32Array(16);
class U6 extends Zp {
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
      zl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, u = a, d = this.h3 | 0, f = d, l = this.h4 | 0, g = l;
    for (let w = 0; w < 5; w++) {
      const k = 4 - w, S = H6[w], L = O6[w], U = Qp[w], D = e0[w], A = M6[w], E = P6[w];
      for (let N = 0; N < 16; N++) {
        const X = Rl(r + Wy(w, o, a, d) + zl[U[N]] + S, A[N]) + l | 0;
        r = l, l = d, d = Rl(a, 10) | 0, a = o, o = X;
      }
      for (let N = 0; N < 16; N++) {
        const X = Rl(s + Wy(k, i, u, f) + zl[D[N]] + L, E[N]) + g | 0;
        s = g, g = f, f = Rl(u, 10) | 0, u = i, i = X;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    zl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const D6 = pa(() => new U6()), F6 = (e, t, n) => e & t ^ ~e & n, j6 = (e, t, n) => e & t ^ e & n ^ t & n, R6 = new Uint32Array([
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
]), Ws = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Js = new Uint32Array(64);
let _S = class extends Zp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ws[0] | 0, this.B = Ws[1] | 0, this.C = Ws[2] | 0, this.D = Ws[3] | 0, this.E = Ws[4] | 0, this.F = Ws[5] | 0, this.G = Ws[6] | 0, this.H = Ws[7] | 0;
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
      Js[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Js[l - 15], w = Js[l - 2], k = jo(g, 7) ^ jo(g, 18) ^ g >>> 3, S = jo(w, 17) ^ jo(w, 19) ^ w >>> 10;
      Js[l] = S + Js[l - 7] + k + Js[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = jo(a, 6) ^ jo(a, 11) ^ jo(a, 25), w = f + g + F6(a, u, d) + R6[l] + Js[l] | 0, S = (jo(r, 2) ^ jo(r, 13) ^ jo(r, 22)) + j6(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    Js.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class z6 extends _S {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const Sd = pa(() => new _S());
pa(() => new z6());
const Vl = BigInt(2 ** 32 - 1), Mh = BigInt(32);
function MS(e, t = !1) {
  return t ? { h: Number(e & Vl), l: Number(e >> Mh & Vl) } : { h: Number(e >> Mh & Vl) | 0, l: Number(e & Vl) | 0 };
}
function V6(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = MS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const X6 = (e, t) => BigInt(e >>> 0) << Mh | BigInt(t >>> 0), G6 = (e, t, n) => e >>> n, q6 = (e, t, n) => e << 32 - n | t >>> n, K6 = (e, t, n) => e >>> n | t << 32 - n, Y6 = (e, t, n) => e << 32 - n | t >>> n, W6 = (e, t, n) => e << 64 - n | t >>> n - 32, J6 = (e, t, n) => e >>> n - 32 | t << 64 - n, Z6 = (e, t) => t, Q6 = (e, t) => e, eI = (e, t, n) => e << n | t >>> 32 - n, tI = (e, t, n) => t << n | e >>> 32 - n, nI = (e, t, n) => t << n - 32 | e >>> 64 - n, rI = (e, t, n) => e << n - 32 | t >>> 64 - n;
function oI(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const sI = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), iI = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, aI = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), cI = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, lI = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), uI = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ut = {
  fromBig: MS,
  split: V6,
  toBig: X6,
  shrSH: G6,
  shrSL: q6,
  rotrSH: K6,
  rotrSL: Y6,
  rotrBH: W6,
  rotrBL: J6,
  rotr32H: Z6,
  rotr32L: Q6,
  rotlSH: eI,
  rotlSL: tI,
  rotlBH: nI,
  rotlBL: rI,
  add: oI,
  add3L: sI,
  add3H: iI,
  add4L: aI,
  add4H: cI,
  add5H: uI,
  add5L: lI
}, [dI, fI] = Ut.split([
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
].map((e) => BigInt(e))), Zs = new Uint32Array(80), Qs = new Uint32Array(80);
class xd extends Zp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: u, Eh: d, El: f, Fh: l, Fl: g, Gh: w, Gl: k, Hh: S, Hl: L } = this;
    return [t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, u, d, f, l, g, w, k, S, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = k | 0, this.Hh = S | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Zs[A] = t.getUint32(n), Qs[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const E = Zs[A - 15] | 0, N = Qs[A - 15] | 0, X = Ut.rotrSH(E, N, 1) ^ Ut.rotrSH(E, N, 8) ^ Ut.shrSH(E, N, 7), re = Ut.rotrSL(E, N, 1) ^ Ut.rotrSL(E, N, 8) ^ Ut.shrSL(E, N, 7), R = Zs[A - 2] | 0, M = Qs[A - 2] | 0, b = Ut.rotrSH(R, M, 19) ^ Ut.rotrBH(R, M, 61) ^ Ut.shrSH(R, M, 6), _ = Ut.rotrSL(R, M, 19) ^ Ut.rotrBL(R, M, 61) ^ Ut.shrSL(R, M, 6), W = Ut.add4L(re, _, Qs[A - 7], Qs[A - 16]), z = Ut.add4H(W, X, b, Zs[A - 7], Zs[A - 16]);
      Zs[A] = z | 0, Qs[A] = W | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: u, Dh: d, Dl: f, Eh: l, El: g, Fh: w, Fl: k, Gh: S, Gl: L, Hh: U, Hl: D } = this;
    for (let A = 0; A < 80; A++) {
      const E = Ut.rotrSH(l, g, 14) ^ Ut.rotrSH(l, g, 18) ^ Ut.rotrBH(l, g, 41), N = Ut.rotrSL(l, g, 14) ^ Ut.rotrSL(l, g, 18) ^ Ut.rotrBL(l, g, 41), X = l & w ^ ~l & S, re = g & k ^ ~g & L, R = Ut.add5L(D, N, re, fI[A], Qs[A]), M = Ut.add5H(R, U, E, X, dI[A], Zs[A]), b = R | 0, _ = Ut.rotrSH(r, s, 28) ^ Ut.rotrBH(r, s, 34) ^ Ut.rotrBH(r, s, 39), W = Ut.rotrSL(r, s, 28) ^ Ut.rotrBL(r, s, 34) ^ Ut.rotrBL(r, s, 39), z = r & o ^ r & a ^ o & a, q = s & i ^ s & u ^ i & u;
      U = S | 0, D = L | 0, S = w | 0, L = k | 0, w = l | 0, k = g | 0, { h: l, l: g } = Ut.add(d | 0, f | 0, M | 0, b | 0), d = a | 0, f = u | 0, a = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const J = Ut.add3L(b, W, q);
      r = Ut.add3H(J, M, _, z), s = J | 0;
    }
    ({ h: r, l: s } = Ut.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ut.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: u } = Ut.add(this.Ch | 0, this.Cl | 0, a | 0, u | 0), { h: d, l: f } = Ut.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: l, l: g } = Ut.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: w, l: k } = Ut.add(this.Fh | 0, this.Fl | 0, w | 0, k | 0), { h: S, l: L } = Ut.add(this.Gh | 0, this.Gl | 0, S | 0, L | 0), { h: U, l: D } = Ut.add(this.Hh | 0, this.Hl | 0, U | 0, D | 0), this.set(r, s, o, i, a, u, d, f, l, g, w, k, S, L, U, D);
  }
  roundClean() {
    Zs.fill(0), Qs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class hI extends xd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class pI extends xd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class gI extends xd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
pa(() => new xd());
pa(() => new hI());
const yI = pa(() => new pI());
pa(() => new gI());
function t0(e) {
  if (bn(e).byteLength != bd)
    throw Error("Invalid signature");
  return {
    type: st.MessageSignature,
    data: e
  };
}
function mI(e, t) {
  switch (e) {
    case Zt.SerializeP2PKH:
      switch (t) {
        case Ko.Mainnet:
          return ci.MainnetSingleSig;
        case Ko.Testnet:
          return ci.TestnetSingleSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    case Zt.SerializeP2SH:
    case Zt.SerializeP2SHNonSequential:
    case Zt.SerializeP2WPKH:
    case Zt.SerializeP2WSH:
    case Zt.SerializeP2WSHNonSequential:
      switch (t) {
        case Ko.Mainnet:
          return ci.MainnetMultiSig;
        case Ko.Testnet:
          return ci.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function ja(e, t) {
  return { type: st.Address, version: e, hash160: t };
}
function li(e) {
  return da.c32address(e.version, e.hash160);
}
function xi(e, t, n) {
  const r = t || 1, s = n || S6;
  if (QS(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: st.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function dl(e) {
  const t = da.c32addressDecode(e);
  return {
    type: st.Address,
    version: t[0],
    hash160: t[1]
  };
}
function wI(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return bI(t, n);
  } else
    return PS(e);
}
function bI(e, t) {
  const n = dl(e), r = xi(t);
  return {
    type: st.Principal,
    prefix: sa.Contract,
    address: n,
    contractName: r
  };
}
function PS(e) {
  const t = dl(e);
  return {
    type: st.Principal,
    prefix: sa.Standard,
    address: t
  };
}
var $e;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})($e || ($e = {}));
function SI(e) {
  if (e.type === $e.PrincipalStandard)
    return li(e.address);
  if (e.type === $e.PrincipalContract)
    return `${li(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function HS(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return kI(t, n);
  } else
    return n0(e);
}
function n0(e) {
  const t = dl(e);
  return { type: $e.PrincipalStandard, address: t };
}
function xI(e) {
  return { type: $e.PrincipalStandard, address: e };
}
function kI(e, t) {
  const n = dl(e), r = xi(t);
  return OS(n, r);
}
function OS(e, t) {
  if (yc(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: $e.PrincipalContract, address: e, contractName: t };
}
function sf(e, t = !1) {
  switch (e.type) {
    case $e.BoolTrue:
      return !0;
    case $e.BoolFalse:
      return !1;
    case $e.Int:
    case $e.UInt:
      return t ? e.value.toString() : e.value;
    case $e.Buffer:
      return `0x${Vt(e.buffer)}`;
    case $e.OptionalNone:
      return null;
    case $e.OptionalSome:
      return Er(e.value);
    case $e.ResponseErr:
      return Er(e.value);
    case $e.ResponseOk:
      return Er(e.value);
    case $e.PrincipalStandard:
    case $e.PrincipalContract:
      return SI(e);
    case $e.List:
      return e.list.map((r) => Er(r));
    case $e.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Er(e.data[r]);
      }), n;
    case $e.StringASCII:
      return e.data;
    case $e.StringUTF8:
      return e.data;
  }
}
function Er(e) {
  switch (e.type) {
    case $e.ResponseErr:
      return { type: ii(e), value: sf(e, !0), success: !1 };
    case $e.ResponseOk:
      return { type: ii(e), value: sf(e, !0), success: !0 };
    default:
      return { type: ii(e), value: sf(e, !0) };
  }
}
function ii(e) {
  switch (e.type) {
    case $e.BoolTrue:
    case $e.BoolFalse:
      return "bool";
    case $e.Int:
      return "int";
    case $e.UInt:
      return "uint";
    case $e.Buffer:
      return `(buff ${e.buffer.length})`;
    case $e.OptionalNone:
      return "(optional none)";
    case $e.OptionalSome:
      return `(optional ${ii(e.value)})`;
    case $e.ResponseErr:
      return `(response UnknownType ${ii(e.value)})`;
    case $e.ResponseOk:
      return `(response ${ii(e.value)} UnknownType)`;
    case $e.PrincipalStandard:
    case $e.PrincipalContract:
      return "principal";
    case $e.List:
      return `(list ${e.list.length} ${e.list.length ? ii(e.list[0]) : "UnknownType"})`;
    case $e.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${ii(e.data[t])})`).join(" ")})`;
    case $e.StringASCII:
      return `(string-ascii ${$S(e.data).length})`;
    case $e.StringUTF8:
      return `(string-utf8 ${yc(e.data).length})`;
  }
}
const US = () => ({ type: $e.BoolTrue }), DS = () => ({ type: $e.BoolFalse }), vI = (e) => e ? US() : DS(), Jy = BigInt("0xffffffffffffffffffffffffffffffff"), AI = BigInt(0), Zy = BigInt("0x7fffffffffffffffffffffffffffffff"), Qy = BigInt("-170141183460469231731687303715884105728"), EI = (e) => {
  const t = kr(e, !0);
  if (t > Zy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Zy}`);
  if (t < Qy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Qy}`);
  return { type: $e.Int, value: t };
}, Fn = (e) => {
  const t = kr(e, !1);
  if (t < AI)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Jy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Jy}`);
  return { type: $e.UInt, value: t };
}, kd = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: $e.Buffer, buffer: e };
};
function FS() {
  return { type: $e.OptionalNone };
}
function jS(e) {
  return { type: $e.OptionalSome, value: e };
}
function $I(e) {
  return { type: $e.ResponseErr, value: e };
}
function II(e) {
  return { type: $e.ResponseOk, value: e };
}
function r0(e) {
  return { type: $e.List, list: e };
}
function fr(e) {
  for (const t in e)
    if (!gC(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: $e.Tuple, data: e };
}
const qt = (e) => ({ type: $e.StringASCII, data: e }), CI = (e) => ({ type: $e.StringUTF8, data: e });
class RS extends TS {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ji.hash(t);
    const r = Jp(n);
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
    return ji.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ji.exists(this), ji.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const zS = (e, t, n) => new RS(e, t).update(n).digest();
zS.create = (e, t) => new RS(e, t);
Dn.hmacSha256Sync = (e, ...t) => {
  const n = zS.create(Sd, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function LI(e, t = Ko.Mainnet) {
  e = typeof e == "string" ? e : Vt(e);
  const n = mI(Zt.SerializeP2PKH, t), r = ja(n, e2(bn(e)));
  return li(r);
}
function ic(e) {
  return {
    type: st.PublicKey,
    data: bn(e)
  };
}
function VS(e, t, n = En.Compressed) {
  const r = d6(t.data), s = new Zr(Ry(r.r), Ry(r.s)), o = zt.fromSignature(e, s, r.recoveryId), i = n === En.Compressed;
  return o.toHex(i);
}
function TI(e, t, n = En.Compressed) {
  return VS(e, { ...t, data: f6(t.data) }, n);
}
function NI(e) {
  return { type: st.PublicKey, data: e };
}
function mc(e) {
  return !Vt(e.data).startsWith("04");
}
function Du(e) {
  return e.data.slice();
}
function BI(e) {
  const t = PI(e), n = sl(t.data.slice(0, 32), t.compressed);
  return ic(Vt(n));
}
function _I(e) {
  const t = typeof e == "string" ? e : Vt(e), n = zt.fromHex(t).toHex(!0);
  return ic(n);
}
function MI(e) {
  const t = typeof e == "string" ? e : Vt(e), n = zt.fromHex(t).toHex(!1);
  return ic(n);
}
function Ph(e) {
  const t = e.readUInt8(), n = t === 4 ? v6 : k6;
  return NI(zn([t, e.readBytes(n)]));
}
function PI(e) {
  const t = h6(e), n = t.length == IS;
  return { data: t, compressed: n };
}
function HI(e, t) {
  const [n, r] = ed(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = ll(r, 1) + Zr.fromHex(n).toCompactHex();
  return t0(o);
}
function OI(e) {
  return BI(e.data);
}
function UI(e, t, n) {
  return typeof e == "string" && (e = HS(e)), typeof n == "string" && (n = nm(n)), {
    type: st.Payload,
    payloadType: Rt.TokenTransfer,
    recipient: e,
    amount: kr(t, !1),
    memo: n ?? nm("")
  };
}
function DI(e, t, n, r) {
  return typeof e == "string" && (e = dl(e)), typeof t == "string" && (t = xi(t)), typeof n == "string" && (n = xi(n)), {
    type: st.Payload,
    payloadType: Rt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function em(e, t, n) {
  return typeof e == "string" && (e = xi(e)), typeof t == "string" && (t = KI(t)), typeof n == "number" ? {
    type: st.Payload,
    payloadType: Rt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: st.Payload,
    payloadType: Rt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function FI() {
  return { type: st.Payload, payloadType: Rt.PoisonMicroblock };
}
function tm(e, t) {
  if (e.byteLength != Gi)
    throw Error(`Coinbase buffer size must be ${Gi} bytes`);
  return t != null ? {
    type: st.Payload,
    payloadType: Rt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: st.Payload,
    payloadType: Rt.Coinbase,
    coinbaseBytes: e
  };
}
function jI(e, t, n) {
  if (e.byteLength != Gi)
    throw Error(`Coinbase buffer size must be ${Gi} bytes`);
  if (n.byteLength != Th)
    throw Error(`VRF proof buffer size must be ${Th} bytes`);
  return {
    type: st.Payload,
    payloadType: Rt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === $e.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Hh;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Hh || (Hh = {}));
function RI(e, t, n, r, s, o, i) {
  return {
    type: st.Payload,
    payloadType: Rt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function XS(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Rt.TokenTransfer:
      t.push(Ln(e.recipient)), t.push(bi(e.amount, !1, 8)), t.push(us(e.memo));
      break;
    case Rt.ContractCall:
      t.push(us(e.contractAddress)), t.push(us(e.contractName)), t.push(us(e.functionName));
      const n = new Uint8Array(4);
      oa(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Ln(r));
      });
      break;
    case Rt.SmartContract:
      t.push(us(e.contractName)), t.push(us(e.codeBody));
      break;
    case Rt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(us(e.contractName)), t.push(us(e.codeBody));
      break;
    case Rt.PoisonMicroblock:
      break;
    case Rt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Rt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Ln(e.recipient));
      break;
    case Rt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Ln(e.recipient ? jS(e.recipient) : FS())), t.push(e.vrfProof);
      break;
    case Rt.TenureChange:
      t.push(bn(e.tenureHash)), t.push(bn(e.previousTenureHash)), t.push(bn(e.burnViewHash)), t.push(bn(e.previousTenureEnd)), t.push(oa(new Uint8Array(4), e.previousTenureBlocks)), t.push(m6(new Uint8Array(1), e.cause)), t.push(bn(e.publicKeyHash));
      break;
  }
  return zn(t);
}
function zI(e) {
  switch (e.readUInt8Enum(Rt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Rt.TokenTransfer:
      const n = uo(e), r = kr(e.readBytes(8), !1), s = qS(e);
      return UI(n, r, s);
    case Rt.ContractCall:
      const o = ac(e), i = lo(e), a = lo(e), u = [], d = e.readUInt32BE();
      for (let A = 0; A < d; A++) {
        const E = uo(e);
        u.push(E);
      }
      return DI(o, i, a, u);
    case Rt.SmartContract:
      const f = lo(e), l = lo(e, 4, 1e5);
      return em(f, l);
    case Rt.VersionedSmartContract: {
      const A = e.readUInt8Enum(Nh, (X) => {
        throw new Error(`Cannot recognize ClarityVersion: ${X}`);
      }), E = lo(e), N = lo(e, 4, 1e5);
      return em(E, N, A);
    }
    case Rt.PoisonMicroblock:
      return FI();
    case Rt.Coinbase: {
      const A = e.readBytes(Gi);
      return tm(A);
    }
    case Rt.CoinbaseToAltRecipient: {
      const A = e.readBytes(Gi), E = uo(e);
      return tm(A, E);
    }
    case Rt.NakamotoCoinbase: {
      const A = e.readBytes(Gi), E = uo(e), N = e.readBytes(Th);
      return jI(A, E, N);
    }
    case Rt.TenureChange:
      const g = Vt(e.readBytes(20)), w = Vt(e.readBytes(20)), k = Vt(e.readBytes(20)), S = Vt(e.readBytes(32)), L = e.readUInt32BE(), U = e.readUInt8Enum(Hh, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), D = Vt(e.readBytes(20));
      return RI(g, w, k, S, L, U, D);
  }
}
class vd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class Hi extends vd {
  constructor(t) {
    super(t);
  }
}
class Jr extends vd {
  constructor(t) {
    super(t);
  }
}
class Fu extends vd {
  constructor(t) {
    super(t);
  }
}
class Ri extends vd {
  constructor(t) {
    super(t);
  }
}
var $o;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})($o || ($o = {}));
function Oh(e) {
  return t0(Vt(e.readBytes(bd)));
}
function Ra(e, t) {
  return {
    pubKeyEncoding: e,
    type: st.TransactionAuthField,
    contents: t
  };
}
function VI(e) {
  const t = e.readUInt8Enum($o, (n) => {
    throw new Jr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case $o.PublicKeyCompressed:
      return Ra(En.Compressed, Ph(e));
    case $o.PublicKeyUncompressed:
      return Ra(En.Uncompressed, MI(Ph(e).data));
    case $o.SignatureCompressed:
      return Ra(En.Compressed, Oh(e));
    case $o.SignatureUncompressed:
      return Ra(En.Uncompressed, Oh(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function o0(e) {
  return bn(e.data);
}
function XI(e) {
  const t = [];
  switch (e.contents.type) {
    case st.PublicKey:
      t.push(e.pubKeyEncoding === En.Compressed ? $o.PublicKeyCompressed : $o.PublicKeyUncompressed), t.push(Du(_I(e.contents.data)));
      break;
    case st.MessageSignature:
      t.push(e.pubKeyEncoding === En.Compressed ? $o.SignatureCompressed : $o.SignatureUncompressed), t.push(o0(e.contents));
      break;
  }
  return zn(t);
}
function us(e) {
  switch (e.type) {
    case st.Address:
      return fl(e);
    case st.Principal:
      return GS(e);
    case st.LengthPrefixedString:
      return cc(e);
    case st.MemoString:
      return YI(e);
    case st.AssetInfo:
      return KS(e);
    case st.PostCondition:
      return WS(e);
    case st.PublicKey:
      return Du(e);
    case st.LengthPrefixedList:
      return a0(e);
    case st.Payload:
      return XS(e);
    case st.TransactionAuthField:
      return XI(e);
    case st.MessageSignature:
      return o0(e);
  }
}
function GI() {
  return {
    type: st.Address,
    version: ci.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function s0(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Zt.SerializeP2PKH || t === Zt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Zt.SerializeP2WPKH || t === Zt.SerializeP2WSH || t === Zt.SerializeP2WSHNonSequential) && !r.every(mc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Zt.SerializeP2PKH:
      return ja(e, e2(r[0].data));
    case Zt.SerializeP2WPKH:
      return ja(e, fC(r[0].data));
    case Zt.SerializeP2SH:
    case Zt.SerializeP2SHNonSequential:
      return ja(e, hC(n, r.map(Du)));
    case Zt.SerializeP2WSH:
    case Zt.SerializeP2WSHNonSequential:
      return ja(e, pC(n, r.map(Du)));
  }
}
function fl(e) {
  const t = [];
  return t.push(bn(ll(e.version, 1))), t.push(bn(e.hash160)), zn(t);
}
function ac(e) {
  const t = wd(Vt(e.readBytes(1))), n = Vt(e.readBytes(20));
  return { type: st.Address, version: t, hash160: n };
}
function GS(e) {
  const t = [];
  return t.push(e.prefix), t.push(fl(e.address)), e.prefix === sa.Contract && t.push(cc(e.contractName)), zn(t);
}
function qI(e) {
  const t = e.readUInt8Enum(sa, (s) => {
    throw new Jr(`Unexpected Principal payload type: ${s}`);
  }), n = ac(e);
  if (t === sa.Standard)
    return { type: st.Principal, prefix: t, address: n };
  const r = lo(e);
  return {
    type: st.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function cc(e) {
  const t = [], n = yc(e.content), r = n.byteLength;
  return t.push(bn(ll(r, e.lengthPrefixBytes))), t.push(n), zn(t);
}
function lo(e, t, n) {
  t = t || 1;
  const r = wd(Vt(e.readBytes(t))), s = Wp(e.readBytes(r));
  return xi(s, t, n ?? 128);
}
function KI(e) {
  return xi(e, 4, 1e5);
}
function nm(e) {
  if (e && QS(e, Uu))
    throw new Error(`Memo exceeds maximum length of ${Uu} bytes`);
  return { type: st.MemoString, content: e };
}
function YI(e) {
  const t = [], n = yc(e.content), r = dC(Vt(n), Uu * 2);
  return t.push(bn(r)), zn(t);
}
function qS(e) {
  let t = Wp(e.readBytes(Uu));
  return t = t.replace(/\u0000*$/, ""), { type: st.MemoString, content: t };
}
function KS(e) {
  const t = [];
  return t.push(fl(e.address)), t.push(cc(e.contractName)), t.push(cc(e.assetName)), zn(t);
}
function Uh(e) {
  return {
    type: st.AssetInfo,
    address: ac(e),
    contractName: lo(e),
    assetName: lo(e)
  };
}
function i0(e, t) {
  return {
    type: st.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function a0(e) {
  const t = e.values, n = [];
  n.push(bn(ll(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(us(r));
  return zn(n);
}
function YS(e, t, n) {
  const r = wd(Vt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case st.Address:
        s.push(ac(e));
        break;
      case st.LengthPrefixedString:
        s.push(lo(e));
        break;
      case st.MemoString:
        s.push(qS(e));
        break;
      case st.AssetInfo:
        s.push(Uh(e));
        break;
      case st.PostCondition:
        s.push(WI(e));
        break;
      case st.PublicKey:
        s.push(Ph(e));
        break;
      case st.TransactionAuthField:
        s.push(VI(e));
        break;
    }
  return i0(s, n);
}
function WS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(GS(e.principal)), (e.conditionType === Ar.Fungible || e.conditionType === Ar.NonFungible) && t.push(KS(e.assetInfo)), e.conditionType === Ar.NonFungible && t.push(Ln(e.assetName)), t.push(e.conditionCode), e.conditionType === Ar.STX || e.conditionType === Ar.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Hi("The post-condition amount may not be larger than 8 bytes");
    t.push(bi(e.amount, !1, 8));
  }
  return zn(t);
}
function WI(e) {
  const t = e.readUInt8Enum(Ar, (i) => {
    throw new Jr(`Could not read ${i} as PostConditionType`);
  }), n = qI(e);
  let r, s, o;
  switch (t) {
    case Ar.STX:
      return r = e.readUInt8Enum(sc, (a) => {
        throw new Jr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Vt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: Ar.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case Ar.Fungible:
      return s = Uh(e), r = e.readUInt8Enum(sc, (a) => {
        throw new Jr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Vt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: Ar.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case Ar.NonFungible:
      s = Uh(e);
      const i = uo(e);
      return r = e.readUInt8Enum(Bh, (a) => {
        throw new Jr(`Could not read ${a} as FungibleConditionCode`);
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
function JI(e) {
  return new Uint8Array([e.type]);
}
function ZI(e) {
  return e.type === $e.OptionalNone ? new Uint8Array([e.type]) : Qo(e.type, Ln(e.value));
}
function QI(e) {
  const t = new Uint8Array(4);
  return oa(t, e.buffer.length, 0), Qo(e.type, ul(t, e.buffer));
}
function eC(e) {
  const t = Yp(s6(e.value, BigInt(x6)), CS);
  return Qo(e.type, t);
}
function tC(e) {
  const t = Yp(e.value, CS);
  return Qo(e.type, t);
}
function nC(e) {
  return Qo(e.type, fl(e.address));
}
function rC(e) {
  return Qo(e.type, ul(fl(e.address), cc(e.contractName)));
}
function oC(e) {
  return Qo(e.type, Ln(e.value));
}
function sC(e) {
  const t = [], n = new Uint8Array(4);
  oa(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = Ln(r);
    t.push(s);
  }
  return Qo(e.type, zn(t));
}
function iC(e) {
  const t = [], n = new Uint8Array(4);
  oa(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = xi(s);
    t.push(cc(o));
    const i = Ln(e.data[s]);
    t.push(i);
  }
  return Qo(e.type, zn(t));
}
function JS(e, t) {
  const n = [], r = t == "ascii" ? $S(e.data) : yc(e.data), s = new Uint8Array(4);
  return oa(s, r.length, 0), n.push(s), n.push(r), Qo(e.type, zn(n));
}
function aC(e) {
  return JS(e, "ascii");
}
function cC(e) {
  return JS(e, "utf8");
}
function Ln(e) {
  switch (e.type) {
    case $e.BoolTrue:
    case $e.BoolFalse:
      return JI(e);
    case $e.OptionalNone:
    case $e.OptionalSome:
      return ZI(e);
    case $e.Buffer:
      return QI(e);
    case $e.UInt:
      return tC(e);
    case $e.Int:
      return eC(e);
    case $e.PrincipalStandard:
      return nC(e);
    case $e.PrincipalContract:
      return rC(e);
    case $e.ResponseOk:
    case $e.ResponseErr:
      return oC(e);
    case $e.List:
      return sC(e);
    case $e.Tuple:
      return iC(e);
    case $e.StringASCII:
      return aC(e);
    case $e.StringUTF8:
      return cC(e);
    default:
      throw new Hi("Unable to serialize. Invalid Clarity Value.");
  }
}
function lC(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const rm = /* @__PURE__ */ new Map();
function ZS(e, t) {
  const n = rm.get(e);
  if (n !== void 0)
    return n(t);
  const r = lC(e);
  return rm.set(e, r), ZS(e, t);
}
class Dc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return w6(this.readBytes(4), 0);
  }
  readUInt8() {
    return y6(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return p6(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = Vt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Vt(n);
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
    if (ZS(t, r))
      return r;
    throw n(r);
  }
}
function uo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Dc(bn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Dc(e) : t = e;
  switch (t.readUInt8Enum($e, (r) => {
    throw new Jr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case $e.Int:
      return EI(t.readBytes(16));
    case $e.UInt:
      return Fn(t.readBytes(16));
    case $e.Buffer:
      const r = t.readUInt32BE();
      return kd(t.readBytes(r));
    case $e.BoolTrue:
      return US();
    case $e.BoolFalse:
      return DS();
    case $e.PrincipalStandard:
      const s = ac(t);
      return xI(s);
    case $e.PrincipalContract:
      const o = ac(t), i = lo(t);
      return OS(o, i);
    case $e.ResponseOk:
      return II(uo(t));
    case $e.ResponseErr:
      return $I(uo(t));
    case $e.OptionalNone:
      return FS();
    case $e.OptionalSome:
      return jS(uo(t));
    case $e.List:
      const a = t.readUInt32BE(), u = [];
      for (let S = 0; S < a; S++)
        u.push(uo(t));
      return r0(u);
    case $e.Tuple:
      const d = t.readUInt32BE(), f = {};
      for (let S = 0; S < d; S++) {
        const L = lo(t).content;
        if (L === void 0)
          throw new Jr('"content" is undefined');
        f[L] = uo(t);
      }
      return fr(f);
    case $e.StringASCII:
      const l = t.readUInt32BE(), g = l6(t.readBytes(l));
      return qt(g);
    case $e.StringUTF8:
      const w = t.readUInt32BE(), k = Wp(t.readBytes(w));
      return CI(k);
    default:
      throw new Jr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const uC = (e) => e.length % 2 == 0 ? e : `0${e}`, dC = (e, t) => e.padEnd(t, "0"), QS = (e, t) => e ? yc(e).length > t : !1;
function Dh(e) {
  return m1(e);
}
const Zc = (e) => D6(Sd(e)), c0 = (e) => Vt(yI(e)), e2 = (e) => Vt(Zc(e)), fC = (e) => {
  const t = Zc(e), n = ul(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Zc(n);
  return Vt(r);
}, hC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Zc(r);
  return Vt(s);
}, pC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Sd(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = zn(o), a = Zc(i);
  return Vt(a);
};
function gC(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function t2(e) {
  const t = Ln(e);
  return `0x${Vt(t)}`;
}
function yC(e) {
  return uo(e);
}
const pi = (e) => {
  try {
    return da.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function l0() {
  return {
    type: st.MessageSignature,
    data: Vt(new Uint8Array(bd))
  };
}
function n2(e, t, n, r) {
  const s = s0(0, e, 1, [ic(t)]).hash160, o = mc(ic(t)) ? En.Compressed : En.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: kr(n, !1),
    fee: kr(r, !1),
    keyEncoding: o,
    signature: l0()
  };
}
function Qc(e) {
  return "signature" in e;
}
function om(e) {
  return e === Zt.SerializeP2SH || e === Zt.SerializeP2WSH;
}
function mC(e) {
  return e === Zt.SerializeP2SHNonSequential || e === Zt.SerializeP2WSHNonSequential;
}
function sm(e) {
  const t = Dh(e);
  return t.nonce = 0, t.fee = 0, Qc(t) ? t.signature = l0() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function wC(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    bi(e.nonce, !1, 8),
    bi(e.fee, !1, 8),
    e.keyEncoding,
    o0(e.signature)
  ];
  return zn(t);
}
function bC(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    bi(e.nonce, !1, 8),
    bi(e.fee, !1, 8)
  ], n = i0(e.fields);
  t.push(a0(n));
  const r = new Uint8Array(2);
  return g6(r, e.signaturesRequired, 0), t.push(r), zn(t);
}
function SC(e, t) {
  const n = Vt(t.readBytes(20)), r = BigInt(`0x${Vt(t.readBytes(8))}`), s = BigInt(`0x${Vt(t.readBytes(8))}`), o = t.readUInt8Enum(En, (a) => {
    throw new Jr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Zt.SerializeP2WPKH && o != En.Compressed)
    throw new Jr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Oh(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function xC(e, t) {
  const n = Vt(t.readBytes(20)), r = BigInt("0x" + Vt(t.readBytes(8))), s = BigInt("0x" + Vt(t.readBytes(8))), o = YS(t, st.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case st.PublicKey:
        mc(d.contents) || (i = !0);
        break;
      case st.MessageSignature:
        if (d.pubKeyEncoding === En.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new Ri("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === Zt.SerializeP2WSH || e === Zt.SerializeP2WSHNonSequential))
    throw new Ri("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function af(e) {
  return Qc(e) ? wC(e) : bC(e);
}
function cf(e) {
  const t = e.readUInt8Enum(Zt, (n) => {
    throw new Jr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Zt.SerializeP2PKH || t === Zt.SerializeP2WPKH ? SC(t, e) : xC(t, e);
}
function r2(e, t, n, r) {
  const o = e + Vt(new Uint8Array([t])) + Vt(bi(n, !1, 8)) + Vt(bi(r, !1, 8));
  if (bn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return c0(bn(o));
}
function o2(e, t, n) {
  const r = 33 + bd, s = mc(t) ? En.Compressed : En.Uncompressed, o = e + uC(s.toString(16)) + n.data, i = bn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return c0(i);
}
function kC(e, t, n, r, s) {
  const o = r2(e, t, n, r), i = HI(s, o), a = OI(s), u = o2(o, a, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function s2(e, t, n, r, s, o) {
  const i = r2(e, t, n, r), a = ic(VS(i, o, s)), u = o2(i, a, o);
  return {
    pubKey: a,
    nextSigHash: u
  };
}
function vC() {
  const e = n2(Zt.SerializeP2PKH, "", 0, 0);
  return e.signer = GI().hash160, e.keyEncoding = En.Compressed, e.signature = l0(), e;
}
function im(e, t, n) {
  return Qc(e) ? AC(e, t, n) : EC(e, t, n);
}
function AC(e, t, n) {
  const { pubKey: r, nextSigHash: s } = s2(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = s0(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Ri(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function EC(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case st.PublicKey:
        mc(u.contents) || (o = !0), r.push(u.contents);
        break;
      case st.MessageSignature:
        u.pubKeyEncoding === En.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = s2(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents);
        if (om(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Ri("Too many signatures");
        break;
    }
  if (om(e.hashMode) && i !== e.signaturesRequired || mC(e.hashMode) && i < e.signaturesRequired)
    throw new Ri("Incorrect number of signatures");
  if (o && (e.hashMode === Zt.SerializeP2WSH || e.hashMode === Zt.SerializeP2WSHNonSequential))
    throw new Ri("Uncompressed keys are not allowed in this hash mode");
  const a = s0(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new Ri(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function i2(e) {
  return {
    authType: Un.Standard,
    spendingCondition: e
  };
}
function a2(e, t) {
  return {
    authType: Un.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || n2(Zt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function am(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Un.Standard:
        return i2(sm(e.spendingCondition));
      case Un.Sponsored:
        return a2(sm(e.spendingCondition), vC());
      default:
        throw new Fu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function $C(e, t) {
  switch (e.authType) {
    case Un.Standard:
      return im(e.spendingCondition, t, Un.Standard);
    case Un.Sponsored:
      return im(e.spendingCondition, t, Un.Standard);
    default:
      throw new Fu("Invalid origin auth type");
  }
}
function IC(e, t) {
  switch (e.authType) {
    case Un.Standard:
      const n = {
        ...e.spendingCondition,
        fee: kr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Un.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: kr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function CC(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: kr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function LC(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: kr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function TC(e, t) {
  const n = {
    ...t,
    nonce: kr(t.nonce, !1),
    fee: kr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function NC(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Un.Standard:
      t.push(af(e.spendingCondition));
      break;
    case Un.Sponsored:
      t.push(af(e.spendingCondition)), t.push(af(e.sponsorSpendingCondition));
      break;
  }
  return zn(t);
}
function BC(e) {
  const t = e.readUInt8Enum(Un, (r) => {
    throw new Jr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Un.Standard:
      return n = cf(e), i2(n);
    case Un.Sponsored:
      n = cf(e);
      const r = cf(e);
      return a2(n, r);
  }
}
function _C(e, t, n) {
  return typeof e == "string" && (e = wI(e)), {
    type: st.PostCondition,
    conditionType: Ar.STX,
    principal: e,
    conditionCode: t,
    amount: kr(n, !1)
  };
}
class MC {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: kr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? b6, this.postConditionMode = o ?? Si.Deny, this.postConditions = s ?? i0([]), i)
      this.anchorMode = A6(i);
    else
      switch (r.payloadType) {
        case Rt.Coinbase:
        case Rt.CoinbaseToAltRecipient:
        case Rt.NakamotoCoinbase:
        case Rt.PoisonMicroblock:
        case Rt.TenureChange:
          this.anchorMode = Or.OnChainOnly;
          break;
        case Rt.ContractCall:
        case Rt.SmartContract:
        case Rt.VersionedSmartContract:
        case Rt.TokenTransfer:
          this.anchorMode = Or.Any;
          break;
      }
  }
  signBegin() {
    const t = Dh(this);
    return t.auth = am(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Dh(this);
    return t.auth = am(t.auth), t.txid();
  }
  verifyOrigin() {
    return $C(this.auth, this.verifyBegin());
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
    if (n && !Qc(n)) {
      const r = mc(t);
      n.fields.push(Ra(r ? En.Compressed : En.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = kC(n, r, t.fee, t.nonce, s);
    return Qc(t) ? t.signature = o : t.fields.push(Ra(s.data.byteLength === IS ? En.Compressed : En.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return c0(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Fu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = TC(this.auth, t);
  }
  setFee(t) {
    this.auth = IC(this.auth, t);
  }
  setNonce(t) {
    this.auth = CC(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Fu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = LC(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new Hi('"version" is undefined');
    if (this.chainId === void 0)
      throw new Hi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Hi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new Hi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new Hi('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return oa(n, this.chainId, 0), t.push(n), t.push(NC(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(a0(this.postConditions)), t.push(XS(this.payload)), zn(t);
  }
}
function oi(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Dc(bn(e.slice(2))) : t = new Dc(bn(e)) : e instanceof Uint8Array ? t = new Dc(e) : t = e;
  const n = t.readUInt8Enum(Ko, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = BC(t), o = t.readUInt8Enum(Or, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(Si, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = YS(t, st.PostCondition), u = zI(t);
  return new MC(n, s, u, a, i, o, r);
}
function PC(e, t, n) {
  return _C(PS(e), t, n);
}
const HC = vI, Fc = Fn, OC = kd, UC = new Uint8Array([83, 73, 80, 48, 49, 56]);
function cm(e) {
  return Sd(Ln(e));
}
function DC(e) {
  return !(e.type !== $e.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === $e.StringASCII) || e.data["chain-id"].type !== $e.UInt);
}
function FC({ message: e, domain: t }) {
  const n = cm(e);
  if (!DC(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = cm(t);
  return ul(UC, r, n);
}
const c2 = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, jC = /* @__PURE__ */ new Set([4001, -31001]), RC = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], zC = ["result", "data", "payload", "response", "params"], lm = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Ad = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), ga = () => {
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
}, VC = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), l2 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => VC(o, r)) === s
  );
}, u2 = (e) => e ? l2(ga()).some(
  (t) => {
    var n;
    return t.id === e && (Ad(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, d2 = () => {
  if (typeof window > "u")
    return;
  const e = ga(), t = l2(e).filter(
    (n) => {
      var r;
      return Ad(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = ps(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of RC) {
    const r = ps(e, n) ?? (e === window ? void 0 : ps(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, XC = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = ga(), n = ps(t, e) ?? (t === window ? void 0 : ps(window, e)) ?? ld(e);
  if (n)
    return n;
  if (Ad(e) || u2(e))
    return d2();
}, ui = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, GC = ["blockstack-session", "blockstack"], qC = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of GC) {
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
const Ed = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, Kr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, KC = (e) => {
  const t = Kr(e);
  if (!t)
    return null;
  const n = Ed(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, YC = (e) => {
  const t = Kr(e);
  if (!t)
    return null;
  const n = Ed(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, ju = (e, t = "mainnet") => {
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
      return ju(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return ju(r, t);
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
}, WC = (e) => typeof e == "string" ? Ed(e) : c2(Ln(e)), JC = (e) => typeof e == "string" ? Ed(e) : c2(WS(e)), ZC = (e) => e === Si.Allow ? "allow" : "deny", el = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return pi(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = el(s, t + 1);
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
    const o = el(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && pi(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && pi(n.testnet) ? n.testnet.trim() : null;
}, Fh = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, u0 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && jC.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, ia = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = Kr(n == null ? void 0 : n.message) ?? Kr(t.message) ?? Kr(t.error) ?? Kr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, lc = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw ia(t);
    if (t.status === "error")
      throw ia(t.result ?? t);
  }
  return e;
}, jh = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return lc(r);
  } catch (r) {
    throw ia(r);
  }
}, d0 = () => d2(), f0 = () => {
  if (typeof window > "u")
    return;
  const e = ga();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = ps(e, t) ?? (e === window ? void 0 : ps(window, t));
    if (n)
      return n;
  }
}, um = () => {
  if (typeof window > "u")
    return;
  const e = f0();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = ga();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = ps(t, n) ?? (t === window ? void 0 : ps(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Xa = (e) => {
  var r, s;
  const t = ys();
  if (Ad(t) || u2(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = ga() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === d0();
}, lf = (e) => {
  const t = YC(e);
  if (!t)
    return null;
  try {
    const n = oi(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Ru = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = lf(e), r = KC(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Kr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const u = Ru(a, t + 1);
      if (u)
        return u;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of lm)
    if (lf(s[a])) {
      o = Kr(s[a]);
      break;
    }
  const i = Kr(s.txId) || Kr(s.txid) || Kr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Kr(s.txRaw) ?? void 0
    };
  for (const a of lm) {
    const u = lf(s[a]);
    if (u)
      return {
        ...s,
        txId: u,
        txid: u,
        txRaw: Kr(s[a]) ?? void 0
      };
  }
  for (const a of zC) {
    const u = s[a], d = Ru(u, t + 1);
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
}, jc = (e) => {
  const t = Ru(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, QC = (e) => {
  const t = Ru(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, eL = (e) => ({
  ...e,
  fee: Co(e.fee),
  nonce: Co(e.nonce),
  sponsored: e.sponsored === !0
}), tL = (e) => ({
  ...e,
  fee: Co(e.fee),
  nonce: Co(e.nonce),
  sponsored: e.sponsored === !0
}), f2 = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => JC(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => WC(n)),
    network: ju(e.network),
    address: e.stxAddress,
    fee: Co(e.fee),
    nonce: Co(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: ZC(e.postConditionMode),
    postConditions: t
  };
}, nL = (e) => {
  const t = f2(e);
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
}, dm = (e) => ({
  recipient: e.recipient,
  amount: Co(e.amount) ?? "0",
  memo: e.memo,
  network: ju(e.network),
  address: e.stxAddress,
  fee: Co(e.fee),
  nonce: Co(e.nonce),
  sponsored: e.sponsored ?? !1
}), h2 = "WALLET_ADDRESS_MISMATCH";
let fm = 9e4;
const rL = 45e3;
let Rc = null;
const Rh = (e) => {
  e && (Rc = { address: e, at: Date.now() });
}, oL = () => {
  Rc = null;
}, sL = () => Rc && Date.now() - Rc.at <= rL ? Rc.address : null, iL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, aL = async (e) => {
  oL();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = lc(await e.request("wallet_connect")), n = el(t);
  return Rh(n), n;
}, p2 = async (e, t, n, r) => {
  try {
    return lc(await e.request(t, n));
  } catch (s) {
    const o = ia(s);
    if (!iL(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await aL(e);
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
        { code: i ? h2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return lc(await e.request(t, n));
    } catch (a) {
      throw ia(a);
    }
  }
};
let hm = 3e4;
const cL = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${hm / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, hm);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, g2 = async (e, t, n) => {
  const r = (u, d) => {
    if (t && u !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${u} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: h2 }
      );
    return u;
  }, s = sL();
  if (s)
    return ui(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ui(n, "account-read");
  try {
    const u = lc(
      await cL(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = el(u), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (u) {
    if (u0(u))
      throw ia(u);
    ui(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: u instanceof Error ? u.message : String(u)
    });
  }
  if (o)
    return Rh(o), r(o, "wallet_getAccount");
  let i;
  ui(n, "account-reconnect");
  try {
    i = lc(await e.request("wallet_connect"));
  } catch (u) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: u instanceof Error ? u.message : String(u)
    }), ia(u);
  }
  const a = el(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Rh(a), r(a, "wallet_connect");
}, lL = async (e, t) => {
  if (!Xa(e)) {
    ui(t.onProgress, "signing-request");
    const u = await jh(
      e,
      "stx_callContract",
      f2(t)
    );
    return jc(u);
  }
  const n = d0();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var f;
    s = await g2(n, t.stxAddress, t.onProgress), r = "stx_callContract", ui(t.onProgress, "signing-request");
    const u = nL(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: ys(),
      contract: u.contract,
      functionName: u.functionName,
      functionArgCount: u.functionArgs.length,
      postConditionMode: u.postConditionMode,
      postConditionCount: ((f = u.postConditions) == null ? void 0 : f.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const d = await p2(
      n,
      "stx_callContract",
      u,
      t.stxAddress ?? s
    );
    return jc(d);
  };
  let i;
  const a = new Promise((u, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              fm / 1e3
            )}s (provider=${ys() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, fm);
  });
  try {
    return await Promise.race([o(), a]);
  } finally {
    i && clearTimeout(i);
  }
}, uL = async (e, t) => {
  if (!Xa(e)) {
    const o = await jh(
      e,
      "stx_transferStx",
      dm(t)
    );
    return jc(o);
  }
  const n = f0();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await jh(
      n,
      "stx_transferStx",
      dm(t)
    );
    return jc(o);
  }
  const r = d0();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await g2(r, t.stxAddress);
  const s = await p2(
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
  return jc(s);
}, dL = () => ys(), h0 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = ys(), t = e ? XC(e) : void 0;
  if (t)
    return t;
  const n = ga() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, fL = (e, t) => {
  const n = h0(), r = eL(e);
  return ui(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ui(e.onProgress, "legacy-request"), jy(r, t)) : void lL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Fh(s) && !Xa(n)) {
      jy(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), u0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, pm = (e, t) => {
  const n = h0(), r = tL({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, QC(s));
    }
  });
  if (!n || typeof n.request != "function")
    return jl(r, t);
  if (Xa(n) && !f0()) {
    const s = um();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: ys(),
        route: "legacy-transaction-request"
      }), jl(r, s);
  }
  return void uL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Fh(s) && Xa(n)) {
      const a = um();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: ys(),
          route: "legacy-transaction-request"
        }), jl(r, a);
        return;
      }
    }
    if (Fh(s) && !Xa(n)) {
      jl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), u0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, hL = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), gm = (e) => t2(e).replace(/^0x/, ""), ym = "This wallet cannot sign messages. Try Xverse or Leather.", mm = (e) => typeof (e == null ? void 0 : e.request) == "function", wm = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", pL = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, gL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function yL(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: gm(t.message),
    domain: gm(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function mL(e, t) {
  const n = await Q5({
    domain: t.domain,
    message: t.message,
    network: md(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? hL()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Xl(e) {
  var s, o;
  const t = dL() || "", n = /xverse/i.test(t);
  let r = h0();
  if (n && !wm(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (wm(r))
    try {
      return await mL(r, e);
    } catch (i) {
      if (n || !mm(r) || !gL(i)) throw i;
    }
  if (!n && mm(r))
    try {
      return await yL(r, e);
    } catch (i) {
      throw pL(i) ? new Error(ym) : i;
    }
  throw new Error(ym);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function wL(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function $d(e, ...t) {
  if (!wL(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function bm(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function bL(e, t) {
  $d(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function zh(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function uf(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Ro(e, t) {
  return e << 32 - t | e >>> t;
}
const SL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", xL = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function p0(e) {
  if ($d(e), SL)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += xL[e[n]];
  return t;
}
function kL(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function y2(e) {
  return typeof e == "string" && (e = kL(e)), $d(e), e;
}
class vL {
}
function AL(e) {
  const t = (r) => e().update(y2(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function EL(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, a, r);
}
function $L(e, t, n) {
  return e & t ^ ~e & n;
}
function IL(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class CL extends vL {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = uf(this.buffer);
  }
  update(t) {
    bm(this), t = y2(t), $d(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const u = uf(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    bm(this), bL(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, zh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    EL(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = uf(t), u = this.outputLen;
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
const ei = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), LL = /* @__PURE__ */ Uint32Array.from([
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
]), ti = /* @__PURE__ */ new Uint32Array(64);
class TL extends CL {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = ei[0] | 0, this.B = ei[1] | 0, this.C = ei[2] | 0, this.D = ei[3] | 0, this.E = ei[4] | 0, this.F = ei[5] | 0, this.G = ei[6] | 0, this.H = ei[7] | 0;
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
      ti[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = ti[l - 15], w = ti[l - 2], k = Ro(g, 7) ^ Ro(g, 18) ^ g >>> 3, S = Ro(w, 17) ^ Ro(w, 19) ^ w >>> 10;
      ti[l] = S + ti[l - 7] + k + ti[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: u, G: d, H: f } = this;
    for (let l = 0; l < 64; l++) {
      const g = Ro(a, 6) ^ Ro(a, 11) ^ Ro(a, 25), w = f + g + $L(a, u, d) + LL[l] + ti[l] | 0, S = (Ro(r, 2) ^ Ro(r, 13) ^ Ro(r, 22)) + IL(r, s, o) | 0;
      f = d, d = u, u = a, a = i + w | 0, i = o, o = s, s = r, r = w + S | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, u, d, f);
  }
  roundClean() {
    zh(ti);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), zh(this.buffer);
  }
}
const NL = /* @__PURE__ */ AL(() => new TL()), g0 = NL, BL = "xtrata.xyz/radio/listening-wallet", _L = "Link a temporary listening wallet for pay-per-play; no spending permission", jn = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && pi(e), ML = (e) => ({
  domain: fr({ name: qt(BL), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: qt(_L),
    main: qt(e.main),
    listening: qt(e.listening),
    issued: Fn(e.issued)
  })
}), Sm = 1000000n, fs = 1000000n, zu = 50n, Tn = 3000n, fo = 300n, Ic = 3000n, PL = 50000n, HL = 300n, OL = 200n, Id = 15000n, Gn = (e) => e + zu;
function ao(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / Sm}.${(n % Sm).toString().padStart(6, "0")}`;
}
function df(e, t = fo) {
  return e <= Tn ? 0 : Number((e - Tn) / Gn(t));
}
function ff(e, t = 0n) {
  const n = fs - e - t;
  return n > 0n ? n : 0n;
}
function UL(e, t = fo) {
  return e > fs ? "over" : e < Tn + Gn(t) ? "empty" : e < PL ? "low" : "ok";
}
const m2 = 10000n, y0 = 1000000n, Vu = 3000n, DL = (e, t) => `${e}#gift=${t}`, FL = 100, Cc = (e, t = fo) => e <= Tn ? 0 : Number((e - Tn) / Gn(t)), xm = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), m0 = "xtrata.xyz/radio/gifts", zc = 40, jL = "Create an Xtrata radio gift player", yu = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), RL = /^[^\u0000-\u001f\u007f<>]+$/u;
function km(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && RL.test(e) : !n;
}
function w0(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!km(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!km(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > zc) throw new Error(`A player holds 1 to ${zc} songs.`);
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
const w2 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return p0(g0(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, zL = (e) => ({
  domain: fr({ name: qt(m0), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: qt(jL),
    admin: qt(e.admin),
    player: qt(e.hash),
    issued: Fn(e.issued)
  })
}), Ur = (e) => e.tracks.filter((t) => !t.hidden), VL = (e) => e.tracks.find((t) => t.hidden) ?? null, hf = [300, 500, 1e3], b2 = "xtrata.xyz/music/release", XL = "Release music on Xtrata Music; no spending permission", GL = (e) => ({
  domain: fr({ name: qt(b2), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: qt(XL), artist: qt(e.artist), release: qt(e.hash), issued: Fn(e.issued) })
}), qL = "Set the price of my release on Xtrata Music; no spending permission", S2 = 100000n, x2 = 1000000000n, KL = (e) => e === 0n || e >= S2 && e <= x2, YL = (e) => ({
  domain: fr({ name: qt(b2), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: qt(qL), artist: qt(e.artist), release: qt(e.release), price: Fn(BigInt(e.price)), issued: Fn(e.issued) })
}), mu = (e, t) => [
  ...e.legs.map((n) => ({ to: n.to, ustx: BigInt(n.amount), memo: t })),
  ...e.playsTo && e.plays && e.plays !== "0" && e.playsMemo ? [{ to: e.playsTo, ustx: BigInt(e.plays), memo: e.playsMemo }] : []
];
function WL(e, t) {
  return [r0(mu(e, t).map((n) => fr({ to: n0(n.to), ustx: Fn(n.ustx), memo: kd(new TextEncoder().encode(n.memo)) })))];
}
function JL(e) {
  const t = (n, r, s) => fr({ to: n0(n), ustx: Fn(BigInt(r)), memo: kd(new TextEncoder().encode(s)) });
  return [r0([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const Xr = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, ZL = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, QL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", eT = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", tT = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function nT(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || tT.some((i, a) => {
    var u;
    return ((u = t["core-" + (a + 1)]) == null ? void 0 : u.value) !== QL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const k2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", pf = 3, rT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", oT = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", vm = 1, Am = (e) => 3000n + 1000n * BigInt(e), [Vh, v2] = k2.split("."), so = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Xh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function sT(e) {
  return so(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function gi(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function A2(e, t = []) {
  const n = await gi(`/v2/contracts/call-read/${Vh}/${v2}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Vh, arguments: t.map((r) => "0x" + so(Ln(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Er(uo(n.result));
}
async function iT() {
  const e = await gi(`/v2/contracts/source/${Vh}/${v2}?proof=0`);
  if (typeof e.source != "string" || await sT(e.source) !== eT) throw Error("Deployed source does not match the tested helper.");
  if (nT(await A2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function E2(e) {
  return e.startsWith("SP") && pi(e) && !e.includes(".");
}
async function aT(e) {
  var r;
  if (!E2(e)) throw Error("Invalid mainnet wallet address.");
  const t = await gi(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await gi(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function cT(e) {
  const t = await gi(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function lT(e, t) {
  var s, o;
  const n = await A2("get-owner", [Fc(e), Fc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !E2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function uT(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Xh(e), signal: AbortSignal.timeout(15e3) });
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
async function dT(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function fT(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = oi(Xh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || li(ja(ci.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || li(r.contractAddress) + "." + r.contractName.content !== k2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || so(Ln(r.functionArgs[0])) !== so(Ln(Fc(e.core))) || so(Ln(r.functionArgs[1])) !== so(Ln(Fc(e.song))) || so(Ln(r.functionArgs[2])) !== so(Ln(OC(Xh(e.id)))) || e.amount !== "50" || t.postConditionMode !== Si.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== sc.Equal || o.principal.prefix !== 2 || li(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || li(r.contractAddress) + "." + r.contractName.content !== rT || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || so(Ln(r.functionArgs[0])) !== so(Ln(Fc(e.song))) || typeof e.liked != "boolean" || so(Ln(r.functionArgs[1])) !== so(Ln(HC(e.liked))) || e.amount !== "0" || t.postConditionMode !== Si.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Er(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const $2 = 100000n, hT = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function pT(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !jn(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= $2).sort(hT);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Gl = 50;
function Xu(e) {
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
async function gT(e, t, n = 4) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${Gl}&offset=${i}`, s = Xu(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Gl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= Gl ? s : Xu(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const u = pT(a.transfers, e);
      if (u.ok && u.funder) return o > 0 ? { ...u, distinct: Math.max(u.distinct, 2) } : u;
      if (o === 0) return u;
      o = Math.max(0, o - Gl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const as = 50, yT = 6, mT = 20, Em = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function $m(e, t) {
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
async function wT(e, t, n) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (u) => {
      s.add(`${u.txId}:${u.txIndex}:${u.transferType ?? ""}`), r.set(`${u.txId}:${u.txIndex}:${u.sender}:${u.amount}`, u);
    }, i = Xu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${as}&offset=0`));
    if (!i || i.total > yT * as) return { ok: !1 };
    i.transfers.forEach(o);
    for (let u = as; u < i.total; u += as) {
      const d = Xu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${as}&offset=${u}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const a = /* @__PURE__ */ new Map();
    if (n) {
      const u = (l) => `/extended/v1/address/${e}/transactions?limit=${as}&offset=${l}`, d = $m(await t(u(0)), e);
      if (!d || d.total > mT * as) return { ok: !1 };
      const f = new Set(d.rows);
      for (const l of d.sent) a.set(l.txId, l);
      for (let l = as; l < d.total; l += as) {
        const g = $m(await t(u(l)), e);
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
function bT(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((l) => l && typeof l.sender == "string" && l.sender !== t && /^\d+$/.test(l.amount) && BigInt(l.amount) > 0n).sort(Em).map((l, g) => {
    const w = BigInt(l.amount);
    return r && l.sender === r.sender ? { sender: l.sender, left: w, kind: "gift", to: r.payer, at: g } : jn(l.sender) && w >= $2 ? { sender: l.sender, left: w, kind: "deposit", to: l.sender, at: g } : { sender: l.sender, left: w, kind: "dust", to: null, at: g };
  }), o = s.reduce((l, g) => l + g.left, 0n), i = [...e.outgoing].filter((l) => l && l.recipient !== t && jn(l.recipient) && l.amount > 0n).sort(Em), a = i.reduce((l, g) => l + g.amount, 0n), u = o - n - a;
  if (u < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (l, g) => {
    let w = g;
    for (const k of l) {
      if (w <= 0n) break;
      const S = k.left < w ? k.left : w;
      k.left -= S, w -= S;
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
function ST(e, t) {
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
function Im(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const La = 1500n, gf = 3000n, yf = 6000n, wu = [100, 250, 500], xT = (e, t) => BigInt(e) * Gn(t), Ta = ["prepared", "signed", "unknown", "pending"], kT = 30 * 6e4, Gu = 6e4, Na = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, vT = 3e3, qu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", mf = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function AT(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, u = null, d = null, f = !1, l = !1, g = !1, w = null, k = !1, S = "", L = "", U = 0, D, A = null, E, N = [], X, re = -1 / 0;
  const R = /* @__PURE__ */ new Set();
  let M = null, b = !1, _ = 0, W = null, z = null, q = !1, J = null, ye = !1, Pe = null, Ue = !1, $ = !1, P = !1, ce = !1, Ie = !1, Ne = 0, et = null, Xt = Promise.resolve();
  const tt = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? fo.toString()), ke = (x) => !!o && !(o.features ?? []).includes(x), ne = (x, T) => `xtrata.ppp.v1.${x}:${T}`, fe = "xtrata.ppp.v1.as-main", te = () => {
    if (e.main()) return;
    const x = e.store.get(fe);
    return x && jn(x) ? x : void 0;
  }, v = () => e.main() ?? te(), F = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const T = JSON.parse(e.store.get(ne("entries", x)) || "[]");
      return Array.isArray(T) ? T : [];
    } catch {
      return [];
    }
  }, se = (x) => {
    const T = [x, ...F(x.address).filter((y) => !(y.txid === x.txid && y.kind === x.kind))].slice(0, 200);
    e.store.set(ne("entries", x.address), JSON.stringify(T));
  }, xe = (x = o == null ? void 0 : o.address) => !!x && e.store.get(ne("on", x)) !== "0", be = (x) => {
    o != null && o.address && e.store.set(ne("on", o.address), x ? "1" : "0");
  }, H = () => F().filter((x) => Ta.includes(x.status)), ie = () => ht() ? [...H(), ...F(Fe()).filter((x) => Ta.includes(x.status))] : H(), ue = () => V(o == null ? void 0 : o.address), V = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(e.store.get(ne("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, oe = (x, T = o == null ? void 0 : o.address) => {
    T && e.store.set(ne("deposit", T), JSON.stringify(x));
  };
  let he = null;
  const nt = (x = Gu) => {
    const T = e.now();
    he = { since: he && T < he.until ? he.since : T, until: Math.max((he == null ? void 0 : he.until) ?? 0, T + x) };
  }, it = () => !!he && e.now() < he.until && (i === void 0 || i < Tn + Gn(tt())), Ae = () => !!ue() || it(), Fe = () => ke("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), ht = () => !!(o != null && o.address) && Fe() !== o.address, Ee = () => ht() ? u && u.for === Fe() ? u.value : void 0 : i, Ye = () => ke("likeFee") ? OL : HL, He = (x) => x !== void 0 && x < Tn + Ye(), Tt = () => H().filter((x) => e.now() - x.created > kT && R.has(x.txid)), We = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!v() || r === v() && !t.allowed), B = () => We() && !(o != null && o.linked), O = () => {
    const x = v();
    return !B() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, ae = (x) => ne("return-to", x), de = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const T = e.store.get(ae(x));
    return T && jn(T) && T !== x ? T : void 0;
  }, Ce = (x = o == null ? void 0 : o.address) => M && M.for === x ? M.res : null;
  function at() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = de();
    if (x) return { to: x, kind: "chosen" };
    const T = Ce();
    if (T != null && T.ok && T.funder) return { to: T.funder, kind: "funder" };
  }
  const _e = (x) => ne("gift", x);
  function pe() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((J == null ? void 0 : J.for) === x) return J.info;
    try {
      const T = JSON.parse(e.store.get(_e(x)) || "null");
      return T && typeof T.returnTo == "string" && typeof T.treasury == "string" ? T : null;
    } catch {
      return null;
    }
  }
  const Ve = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let je = null, It = null, on = !1;
  const dn = (x) => ne("award-claim", x), I = (x) => ne("award-send", x), Q = (x) => {
    try {
      const T = JSON.parse(e.store.get(I(x)) || "null");
      return T && typeof T.txid == "string" && e.now() - T.at < 2 * 36e5 ? T : null;
    } catch {
      return null;
    }
  }, le = (x) => ne("sent", x), Z = (x) => {
    try {
      const T = JSON.parse(e.store.get(le(x)) || "{}");
      return Object.fromEntries(Object.entries(T && typeof T == "object" ? T : {}).filter(([y, C]) => /^\d+$/.test(y) && C && typeof C.txid == "string" && typeof C.to == "string" && e.now() - Number(C.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, ee = (x) => {
    try {
      const T = JSON.parse(e.store.get(dn(x)) || "null");
      return T && typeof T.txid == "string" && e.now() - T.at < 2 * 36e5 ? T : null;
    } catch {
      return null;
    }
  };
  async function ve(x = !1) {
    var Be;
    const T = Ve();
    if (!T || !e.awardStatus || on) return;
    const y = (je == null ? void 0 : je.for) === T ? je : null, C = y == null ? void 0 : y.view.state, G = C === "not-a-player" && ((Be = pe()) == null ? void 0 : Be.drop) === "players", K = y ? G ? 2e4 : C === "off" || C === "not-a-player" ? 30 * 6e4 : ee(T) || Q(T) ? 2e4 : C === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(y && !x && e.now() - y.at < K)) {
      on = !0;
      try {
        const me = await e.awardStatus(T);
        if (je = { for: T, view: me, at: e.now() }, me.state === "claimed" && e.store.set(dn(T), ""), me.state === "claimed" && me.holds === !1 && e.store.set(I(T), ""), me.state === "ready" && e.awardName && (It == null ? void 0 : It.for) !== T)
          try {
            It = { for: T, name: await e.awardName(T), at: e.now() };
          } catch {
            It = { for: T, name: void 0, at: e.now() };
          }
      } catch {
        je = { for: T, view: y && y.view.state !== "off" && y.view.state !== "not-a-player" ? { ...y.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        on = !1;
      }
    }
  }
  function Je() {
    const x = Ve();
    if (!x || (je == null ? void 0 : je.for) !== x) return null;
    const T = je.view;
    if (T.state === "off" || T.state === "not-a-player") return null;
    const y = T.state === "claimed" ? null : ee(x), C = T.state === "claimed" && T.holds !== !1 ? Q(x) : null;
    return { ...T, ...(It == null ? void 0 : It.for) === x ? { name: It.name } : {}, ...y ? { claimTx: y.txid } : {}, ...C ? { sendTx: C.txid } : {} };
  }
  async function Xe() {
    var G;
    const x = o == null ? void 0 : o.address;
    if (!x || !e.giftInfo || !((G = t == null ? void 0 : t.gifts) != null && G.enabled) || ye) return;
    const T = (J == null ? void 0 : J.for) === x ? J : null, y = T ? T.ok ? T.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (T && e.now() - T.at < y) return;
    ye = !0;
    const C = pe();
    try {
      const K = await e.giftInfo(x);
      J = { for: x, info: K, ok: !0, at: e.now() }, e.store.set(_e(x), JSON.stringify(K));
    } catch {
      J = { for: x, info: C, ok: !1, at: e.now() };
    } finally {
      ye = !1;
    }
  }
  const Me = (x) => x.reduce((T, y) => Ta.includes(y.status) ? T + BigInt(y.amount || "0") + BigInt(y.fee || "0") : T, 0n), Nt = () => Me(F());
  function ct() {
    if (i === void 0) return 0;
    if (Et()) {
      const T = Ee() - Me(F(Fe())) - BigInt(wn.length) * Gn(tt());
      return T > 0n ? df(T, tt()) : 0;
    }
    const x = i - Nt() - BigInt(wn.length) * Gn(tt());
    return x > 0n ? df(x, tt()) : 0;
  }
  function Et() {
    if (!ht() || ke("rootPlay") || i === void 0 || i >= Tn + Gn(tt())) return !1;
    const x = Ee();
    return x !== void 0 && x - Me(F(Fe())) >= Tn + Gn(tt());
  }
  const Gt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ft = "EMPTY — ADD STX TO PLAY";
  function $t() {
    if (!(t != null && t.here)) return null;
    const x = (T, y) => ({ reason: T, text: y });
    switch (Br()) {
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
        return Ae() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", ht() ? Gt : Ft);
      case "ready":
        return !xe() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : P ? ct() < 1 ? x("out", ht() ? Gt : Ft) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const mn = () => {
    var x;
    return !!(o != null && o.address) && ht() && !!((x = pe()) != null && x.player);
  };
  function qn() {
    return mn() ? { locked: !0, known: !0 } : null;
  }
  const hn = 3 * 6e4, To = () => !!pe() && !!e.history && !(o != null && o.linked);
  async function Fr() {
    const x = o.address, T = pe(), { balance: y, nonce: C } = await e.chain.account(x), G = await e.history(x, !0);
    if (!G.ok) return null;
    const K = de(), Be = bT({ self: x, balance: y, inbound: G.inbound, outgoing: G.outgoing, gift: { sender: T.treasury, payer: T.returnTo }, ...K ? { chosen: K } : {} });
    if (!Be.ok) return null;
    const me = Be.parts.filter((yt) => yt.kind === "deposit"), Qe = K && me.length ? [...Be.parts.filter((yt) => yt.kind !== "deposit"), { to: K, kind: "deposit", amount: me.reduce((yt, mt) => yt + mt.amount, 0n), newest: Math.max(...me.map((yt) => yt.newest)) }].sort((yt, mt) => yt.newest - mt.newest) : Be.parts, rt = ST(Qe, Ic);
    return { balance: y, nonce: C, parts: Qe, steps: rt.steps, tooSmall: rt.tooSmall.length };
  }
  const ya = () => Ue ? { state: "unavailable" } : !Pe || e.now() - Pe.at > hn || i !== void 0 && i !== Pe.balance ? { state: "none" } : Pe.plan;
  function Br() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const x = v();
    if (!B()) {
      if (!x) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : O() ? "wrong-wallet" : o.state === "known" ? "locked" : !B() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > fs && !o.backedUp ? "over" : i < Tn + Gn(tt()) ? Et() ? "ready" : "fund" : "ready" : "loading";
  }
  const ma = () => {
    var x, T, y, C, G;
    return {
      step: Br(),
      busy: d,
      message: S,
      error: L,
      notice: No(),
      gate: t,
      main: v(),
      mainConnected: !!e.main(),
      standIn: te(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: Je(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((K) => K === "over" && (o != null && o.backedUp) ? "ok" : K)(UL(i, tt())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > fs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : df(i, tt()),
      allowance: i === void 0 ? fs : ff(i, BigInt(((x = ue()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: xe(),
      entries: F(),
      depositTxid: ((T = ue()) == null ? void 0 : T.txid) ?? D,
      depositPending: Ae(),
      arrival: Ae() ? { since: ((y = ue()) == null ? void 0 : y.at) ?? (he == null ? void 0 : he.since) ?? e.now(), graceMs: Gu } : null,
      walletOutdated: ke("like"),
      canAnother: !!o && !ke("another"),
      canForget: !!o && !ke("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (J == null ? void 0 : J.for) === o.address && J.ok ? !!J.info : null,
      linkedListening: X && X === v() ? N.map((K) => K.listening) : [],
      serverLinked: !!A && E === `${v()}:${o == null ? void 0 : o.address}`,
      stuck: Tt().length,
      armed: ce,
      queued: wn.length,
      solo: B(),
      returnTo: (C = at()) == null ? void 0 : C.to,
      returnToKind: (G = at()) == null ? void 0 : G.kind,
      funderState: (() => {
        const K = Ce();
        return K ? K.ok ? K.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const K = Ce();
        return !!K && K.ok && K.distinct > 1;
      })(),
      walletCannotSolo: B() && ke("standalone"),
      walletCannotMulti: ke("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((K) => K !== v() && K !== (o == null ? void 0 : o.linked)),
      creditedTo: B() && (o != null && o.address) && (W == null ? void 0 : W.for) === o.address && W.main ? W.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(ne("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (z == null ? void 0 : z.for) === o.address && z.unused,
      gift: (() => {
        const K = pe();
        return K ? { player: K.player, from: K.from, source: K.source, amount: K.amount, ...K.drop !== void 0 ? { drop: K.drop } : {} } : null;
      })(),
      giftPlays: pe() ? ct() : 0,
      albumFromMain: Et(),
      playCost: Gn(tt()),
      giftStop: $t(),
      albumLock: qn(),
      returnPlan: ya(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: ke("slots"),
      likeFunds: (() => {
        var me;
        const K = Fe();
        if (!K || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Be = Ee();
        return { address: K, balance: Be, low: He(Be), album: ht(), pending: !!V(K), txid: (me = V(K)) == null ? void 0 : me.txid, main: v() };
      })()
    };
  }, No = () => U ? U < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", jt = (x, T = "") => {
    S = x, L = T, e.changed();
  };
  async function Sn(x, T) {
    if (!d) {
      d = x, L = "", e.changed();
      try {
        await T();
      } catch (y) {
        const C = y instanceof Error ? y.message : String(y);
        L = /Cancelled in the listening wallet/.test(C) ? "" : C, L || (S = "Not now. Nothing was signed.", Ie = !0);
      } finally {
        d = null, await Mr(!0);
      }
    }
  }
  const wa = () => !!(t != null && t.enabled) && t.here && (B() || !!v() && t.allowed), ba = () => wa() && !O(), Bo = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", to = () => {
    if (O()) throw new Error(Bo());
  };
  async function xn() {
    if (!wa()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Kn = (x) => {
    const T = v();
    return x.request("listening.status", T ? { main: T } : void 0);
  };
  async function _r(x = !1) {
    o != null && o.address && (!x && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await j(x)));
  }
  async function j(x = !1) {
    const T = Fe();
    if (!(!ht() || !T || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (u == null ? void 0 : u.for) === T && e.now() - u.at < 3e4))
      try {
        u = { for: T, value: await e.chain.balance(T), at: e.now() };
      } catch {
      }
  }
  async function bt(x) {
    if ((X !== x || e.now() - re >= 6e4) && (N = await e.links(x), X = x, re = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const T = `${x}:${o.address}`;
    E === T && A || (A = N.find((y) => y.listening === o.address) ?? null, E = T);
  }
  async function Vn() {
    const x = o == null ? void 0 : o.address;
    if (!B() || !x || o != null && o.linked || !e.funder || b || !i || i <= 0n) return;
    const T = Ce(x);
    if (T != null && T.ok && T.funder) return;
    const y = T != null && T.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, _ - 1), 30 * 6e4);
    if (!(M && M.for === x && e.now() - M.at < y)) {
      b = !0;
      try {
        M = { for: x, res: await e.funder(x), at: e.now() };
      } catch {
        M = { for: x, res: { ok: !1 }, at: e.now() };
      } finally {
        b = !1;
      }
      _ = M.res.ok ? 0 : _ + 1;
    }
  }
  async function vi() {
    const x = o == null ? void 0 : o.address;
    if (!(!B() || !x || o != null && o.linked || !e.mainOf || q) && !(W && W.for === x && (W.ok || e.now() - W.at < 6e4))) {
      q = !0;
      try {
        W = { for: x, main: await e.mainOf(x), ok: !0, at: e.now() };
      } catch {
        W = { for: x, main: null, ok: !1, at: e.now() };
      } finally {
        q = !1;
      }
    }
  }
  async function Sa() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (z == null ? void 0 : z.for) === x) && e.store.get(ne("created", x)) !== "1")
      try {
        z = { for: x, unused: await e.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function Ss() {
    var G;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let T, y = !1;
    const C = /* @__PURE__ */ new Map();
    for (const K of ie())
      try {
        const Be = await e.chain.transaction(K.txid);
        if (!Be) {
          if (R.add(K.txid), e.now() - K.created > 15 * 6e4 && !C.has(K.address) && C.set(K.address, await e.chain.confirmedNonce(K.address)), T = C.get(K.address), T !== void 0 && T > BigInt(K.nonce)) {
            se({ ...K, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((K.status === "unknown" || K.status === "signed") && K.raw)
            try {
              await e.chain.broadcast(K.raw, K.txid), se({ ...K, status: "pending" });
            } catch (Qe) {
              Na(Qe) && se({ ...K, status: "failed", note: Qe.message, raw: void 0 });
            }
          continue;
        }
        R.delete(K.txid);
        const me = String(Be.tx_status);
        if (me === "success" && Be.canonical !== !1 && Be.is_unanchored === !1) {
          if (se({ ...K, status: "confirmed", confirmedAt: e.now(), actualFee: String(Be.fee_rate ?? K.fee), raw: void 0 }), y = !0, K.kind === "like" && (k = !0, K.status !== "confirmed" && typeof K.liked == "boolean"))
            try {
              (G = e.likeConfirmed) == null || G.call(e, K.song, K.liked);
            } catch {
            }
        } else me.startsWith("abort_") || me.startsWith("dropped_") ? se({ ...K, status: "failed", note: me, raw: void 0 }) : K.status !== "pending" && se({ ...K, status: "pending" });
      } catch {
      }
    for (const K of ht() ? [x, Fe()] : [x]) {
      const Be = V(K);
      if (Be)
        try {
          const me = await e.chain.transaction(Be.txid), Qe = String((me == null ? void 0 : me.tx_status) ?? "");
          (Qe === "success" && me.is_unanchored === !1 || Qe.startsWith("abort_") || Qe.startsWith("dropped_") || !me && e.now() - Be.at > 2 * 36e5) && (oe(null, K), Qe === "success" && nt(2e4), a = -1 / 0, u = null, /on its way/i.test(S) && (S = ""));
        } catch {
        }
    }
    return y;
  }
  async function Mr(x = !1) {
    var T;
    try {
      const y = v();
      if ((x || !t || r !== y || e.now() - n > 3e5) && (t = await e.config(y), n = e.now(), r = y), !t.enabled || !t.here || !B() && (!y || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ce && Ei(), e.changed();
        return;
      }
      await xn(), o = await Kn(s), O() && o.state === "unlocked" && (Bn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Kn(s)), y && t.allowed && await bt(y), (o == null ? void 0 : o.state) !== "unlocked" && es.clear(), await xs().catch(() => {
      }), await _r(x), await Vn(), await vi(), await Sa(), await Xe(), await ve(), await Ss() && await _r(!0), await j(), await bc(), U = 0;
    } catch {
      U++;
    }
    if (Br() === "locked" ? ts() : ce && Ei(), k) {
      k = !1;
      try {
        (T = e.likesChanged) == null || T.call(e);
      } catch {
      }
    }
    e.changed(), wn.length && !go && mo();
  }
  const _o = (x) => ne("backup-sent", x), es = /* @__PURE__ */ new Map(), Ai = 10 * 6e4;
  async function xs() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || ke("backupProof") || !s) return;
    const x = o.root ?? o.address;
    if (x) {
      if (o.backedUp) {
        if (e.store.get(_o(x)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(_o(x), "1");
        return;
      }
      if (!(e.now() - (es.get(x) ?? -1 / 0) < Ai)) {
        es.set(x, e.now());
        try {
          const T = await e.backups.get(x);
          if (!T) return;
          await s.request("listening.restoreBackup", T), o = await Kn(s), o.backedUp && (e.store.set(_o(x), "1"), S = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (T) {
          throw es.delete(x), T;
        }
      }
    }
  }
  async function wc(x) {
    const T = o == null ? void 0 : o.root;
    if (!T || o != null && o.slot || !(o != null && o.address) || ke("slots")) return;
    const y = Number(e.store.get(ne("slot", T)));
    if (!(!Number.isSafeInteger(y) || y < 1))
      try {
        const { balance: C } = await e.chain.account(o.address);
        if (C >= Tn + Gn(tt())) return;
        await x.request("listening.openSlot", { slot: y }), o = await Kn(x), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function Mo(x, T) {
    var K;
    to();
    const y = !(o != null && o.address) || xe(o.address), C = o != null && o.linked ? (K = e.nameOf) == null ? void 0 : K.call(e, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: y ? St() : void 0, anyPasskey: T, ...v() ? { main: v() } : {}, ...C ? { label: C } : {} }), o = await Kn(x), y && (xe(o.address) ? await no() : await x.request("listening.stop")), await wc(x), jt(y ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const G = w;
    w = null, G && e.now() - G.at < 12e4 && setTimeout(() => void Mr(!0).then(() => er(G)), 0);
  }
  function ts() {
    ce || d || Ie || Ne >= 3 || !s || !(o != null && o.address) || (ce = !0, Xt = (async () => {
      try {
        await Mo(s, !1), Ne = 0;
      } catch (x) {
        const T = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(T) ? et || (Ie = !0, jt("Not now. Nothing was signed.")) : /did not answer/.test(T) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Ne++, L = T);
      } finally {
        ce = !1;
        const x = et;
        et = null, x ? await x() : await Mr(!0);
      }
    })());
  }
  async function Ei(x) {
    ce && (et = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Xt), x && await x(), e.changed();
  }
  const St = () => ({
    fee: tt().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: fs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function no() {
    if (!(o != null && o.address)) return !1;
    if (P || (P = await e.tabLock(o.address)), !P)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function ks(x, T) {
    const y = o.address, { balance: C, nonce: G } = T ?? await e.chain.account(y);
    i = C;
    const K = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: C.toString(),
      nonce: G.toString(),
      fee: Ic.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (K.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Be = x.mode === "amount" ? x.amount : x.mode === "all" ? C - Ic : C - fs - Ic, me = oi(K.raw);
    if (Er(me.payload.recipient).value !== x.to || String(me.payload.amount) !== K.amount || Be !== void 0 && K.amount !== Be.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Qe = {
      id: mf(),
      address: y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: K.recipient,
      amount: K.amount,
      fee: K.fee,
      nonce: G.toString(),
      created: e.now(),
      status: "signed",
      raw: K.raw,
      txid: K.txid
    };
    e.validate(Qe), se(Qe);
    try {
      await e.chain.broadcast(K.raw, K.txid), se({ ...Qe, status: "pending" });
    } catch (rt) {
      throw se({ ...Qe, status: "unknown", note: rt.message }), rt;
    }
    return K;
  }
  const ho = Id, jr = Ic;
  async function po(x, T, y) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (ke("slots") || ke("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const C = o.slot ?? 0;
    if (x === T || ![x, T].includes(C) || ![x, T].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const G = o.root ?? o.address, K = x === 0 ? G : o.address, Be = T === 0 ? G : o.address, { balance: me, nonce: Qe } = await e.chain.account(K);
    if (me < y + jr + Tn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const rt = await s.request("listening.signMove", { from: x, to: T, amount: y.toString(), fee: jr.toString(), nonce: Qe.toString(), balance: me.toString() }), yt = oi(rt.raw);
    if (rt.from !== K || rt.to !== Be || rt.amount !== y.toString() || Er(yt.payload.recipient).value !== Be || String(yt.payload.amount) !== y.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const mt = {
      id: mf(),
      address: K,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Be,
      amount: rt.amount,
      fee: rt.fee,
      nonce: Qe.toString(),
      created: e.now(),
      status: "signed",
      raw: rt.raw,
      txid: rt.txid
    };
    e.validate(mt), se(mt);
    try {
      await e.chain.broadcast(rt.raw, rt.txid), se({ ...mt, status: "pending" });
    } catch ($n) {
      throw se({ ...mt, status: "unknown", note: $n.message }), $n;
    }
    return oe({ txid: rt.txid, amount: rt.amount, at: e.now() }, Be), Be === G && G !== o.address ? u = null : a = -1 / 0, rt;
  }
  let hr = !1;
  const ns = /* @__PURE__ */ new Map(), vs = (x) => ne("float", x);
  async function bc() {
    if (hr || (o == null ? void 0 : o.state) !== "unlocked" || !ht() || ke("move") || ke("rootLike") || !o.address) return;
    const x = o.address;
    if (e.store.get(vs(x)) === "1") return;
    const T = pe();
    if (!(T != null && T.player) || T.state !== "arrived") return;
    const y = Ee();
    if (y === void 0 || i === void 0) return;
    if (!He(y)) {
      e.store.set(vs(x), "1");
      return;
    }
    if (V(Fe()) || rs() || ie().length || i < ho * 4n + Tn + jr) return;
    const C = ns.get(x);
    if (!(C && (C.n >= 3 || e.now() - C.at < 5 * 6e4))) {
      hr = !0, ns.set(x, { n: ((C == null ? void 0 : C.n) ?? 0) + 1, at: e.now() });
      try {
        await po(o.slot ?? 0, 0, ho), e.store.set(vs(x), "1");
      } catch (G) {
        console.warn("[radio] likes float not sent yet", G);
      } finally {
        hr = !1;
      }
    }
  }
  async function Sc(x) {
    if (H().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (ke("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const T = await Fr().catch(() => null);
    if (!T)
      throw Pe = null, Ue = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Ue = !1, i = T.balance;
    const y = { balance: T.balance, nonce: T.nonce };
    if (x === "excess") {
      const me = Im(T.parts) ?? de();
      if (!me) throw new Error("Choose where to send the excess first.");
      await ks({ mode: "excess", to: me, linked: !1 }, y), Pe = null, jt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const C = T.steps;
    if (!C.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Pe && Pe.balance === T.balance && e.now() - Pe.at <= hn && Pe.steps.length === C.length && Pe.steps.every((me, Qe) => me.to === C[Qe].to && me.mode === C[Qe].mode && me.send === C[Qe].send))) {
      Pe = {
        at: e.now(),
        balance: T.balance,
        steps: C,
        parts: T.parts,
        plan: { state: "ready", steps: C.map((me) => ({ to: me.to, kind: me.kind, send: me.send.toString() })), kept: T.tooSmall, excess: Im(T.parts) }
      }, jt(C.length > 1 ? `This goes back in ${C.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const K = C[0], Be = K.to ?? de();
    if (!Be) throw new Error("Choose where to send the rest first.");
    if (K.mode === "amount" && ke("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await ks({ mode: K.mode, to: Be, linked: !1, ...K.mode === "amount" ? { amount: K.send } : {} }, y), Pe = null, C.length === 1 ? (be(!1), jt("Returned ✓ Paying is off.")) : jt(`Returned ✓ ${C.length - 1} more ${C.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function ar() {
    if (!(o != null && o.unproven)) return;
    const x = await xn();
    await x.request("listening.prove"), o = await Kn(x);
  }
  const vr = {
    forceRefresh: () => Mr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!e.main() && !(x !== null && !jn(x))) {
        if (x === te()) return Mr(!0);
        e.store.set(fe, x ?? ""), L = "", S = "", i = void 0, a = -1 / 0, u = null, await Mr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => Sn("Check the listening wallet…", async () => {
      const x = await xn();
      if (ke("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (H().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Bn(), await x.request("listening.forget"), i = void 0, o = await Kn(x), be(!1), jt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => Sn("Waiting for your passkey…", async () => {
      const T = await xn(), y = !!(x != null && x.another) && !e.main() && !ke("another");
      y && (o == null ? void 0 : o.state) === "unlocked" && await T.request("listening.lock"), await T.request("listening.unlock", { mode: "create", terms: St(), ...e.main() ? { main: e.main() } : {}, ...x != null && x.quick && !e.main() ? { quick: !0 } : {}, ...y ? { another: !0 } : {} }), o = await Kn(T), o.address && e.store.set(ne("created", o.address), "1"), be(!0), jt(B() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await no();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Ii = e.now() + $i;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? nt() : he = null, e.changed();
    },
    giftSent: (x, T) => {
      !(o != null && o.address) || ue() || (oe({ txid: x, amount: T.toString(), at: e.now() }), a = -1 / 0, J = null, je && (je = { ...je, at: -1 / 0 }), jt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (to(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ke("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await xn()).request("listening.bindSlot", { slot: x, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, T, y, C) => {
      oe({ txid: y, amount: C.toString(), at: e.now() }, T), J = null, await vr.openAlbum(x), jt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => Sn("Opening…", async () => {
      if (to(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ke("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || l || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Bn(), await s.request("listening.openSlot", { slot: x }), o = await Kn(s), i = void 0, a = -1 / 0, Pe = null, Ue = !1;
      const T = o.root;
      T && x > 0 && e.store.set(ne("slot", T), String(x)), jt(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const T = () => Sn("Waiting for your passkey…", async () => Mo(await xn(), x));
      return ce ? x ? ke("cancel") ? (jt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Ei(async () => {
        (Br() === "locked" || Br() === "intro") && await T();
      }) : Xt : T();
    },
    link: () => Sn("Sign in your wallet…", async () => {
      to();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const T = (await e.links(x)).find((y) => y.listening === o.address);
      if (T)
        await s.request("listening.link", { main: x, issued: T.issued, mainSignature: T.mainSignature });
      else {
        const y = { main: x, listening: o.address, issued: e.now() }, C = await e.signWithMain(x, ML(y)), G = await s.request("listening.link", { main: x, issued: y.issued, mainSignature: C });
        await e.saveLink({ ...y, mainSignature: C, listeningSignature: G.listeningSignature }), re = -1 / 0;
      }
      jt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await Sn("One more passkey check…", ar), !(o != null && o.unproven)) : !0,
    deposit: () => Sn("Approve the deposit in your wallet…", async () => {
      to(), await ar();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (ue()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (it()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await _r(!0);
      const T = ff(i ?? 0n);
      if (T <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      D = await e.deposit(x, o.address, T), D && oe({ txid: D, amount: T.toString(), at: e.now() }), jt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => Sn("Approve the top-up in your wallet…", async () => {
      to(), await ar();
      const x = e.main(), T = Fe();
      if (!x || !T) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (V(T)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const y = await e.chain.balance(T);
      ht() ? u = { for: T, value: y, at: e.now() } : (i = y, a = e.now());
      const C = ff(y);
      if (C <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const G = await e.deposit(x, T, C);
      G && oe({ txid: G, amount: C.toString(), at: e.now() }, T), jt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => Sn("Adding plays…", async () => {
      if (to(), !ht()) throw new Error("Open the album you want to add plays to first.");
      if (!wu.includes(x)) throw new Error("Choose one of the amounts offered.");
      const T = xT(x, tt());
      if (f || l || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (ie().length || ue()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await po(0, o.slot ?? 0, T), jt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => Sn("Confirm in the listening wallet…", async () => {
      if (!ba()) throw new Error("Connect your wallet first.");
      await no(), await s.request("listening.approveSession", St()), be(!0), jt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => Sn("Clearing…", async () => {
      for (const x of Tt())
        await e.chain.transaction(x.txid) || se({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      jt("Cleared ✓");
    }),
    switchOff: () => Sn("Switching off…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.stop")), be(!1), jt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => Sn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await xn(), T = await x.request("listening.backup");
      o = await Kn(x);
      const y = o.root ?? o.address;
      T != null && T.proof && y && e.backups && await e.backups.save(T.proof).then(() => e.store.set(_o(y), "1"), () => {
      }), jt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, T) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ke("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await xn()).request("listening.signShelf", { action: x, ...T ? { release: T } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, T, y) => {
      var G, K;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (y.plays && y.plays !== "0" && ke("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const C = T ?? {};
      if (((G = C.notes) != null && G.liner || (K = C.songNotes) != null && K.length || C.humanMade) && ke("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await xn()).request("listening.signEdition", { mode: x, content: T, terms: y });
      } finally {
        d = null, e.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (x, T, y) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await xn()).request("listening.signEditionStatement", { kind: x, content: T, ...y !== void 0 ? { note: y } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: () => (o == null ? void 0 : o.state) === "unlocked" && !ke("listener"),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (x, T, y, C) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("listener")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await xn()).request("listening.signListener", { action: x, wallet: T, ...y ? { name: y } : {}, ...C !== void 0 ? { issued: C } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign an album made from the wallets under the player (stage 3). */
    canCompile: () => (o == null ? void 0 : o.state) === "unlocked" && !ke("compilation"),
    /** An album made from songs the wallets under this player hold, signed by the player. Shown in the box first. */
    signCompilation: async (x, T) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("compilation")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await xn()).request("listening.signCompilation", { definition: x, ...T ? { wallets: T } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async () => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ke("listener")) throw new Error("The listening wallet box needs an update first.");
      return (await xn()).request("listening.listenerRead");
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      It = null, await ve(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => Sn("Confirm in the listening wallet…", async () => {
      var Qe, rt, yt, mt;
      const T = Ve();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !T) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (ke("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (ee(T)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || l || g || ie().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await no();
      const y = await e.awardNote(T, x), { balance: C, nonce: G } = await e.chain.account(T);
      if (C < La) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Be = await (await xn()).request("listening.signAward", {
        cls: y.cls,
        number: y.number,
        plays: y.plays,
        record: y.record,
        signature: y.signature,
        fee: La.toString(),
        nonce: G.toString(),
        balance: C.toString()
      }), me = oi(Be.raw);
      if (Be.hero !== T || Be.number !== y.number || ((rt = (Qe = me.payload) == null ? void 0 : Qe.functionName) == null ? void 0 : rt.content) !== "claim" || ((mt = (yt = me.payload) == null ? void 0 : yt.contractName) == null ? void 0 : mt.content) !== oT.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Be.raw, Be.txid), e.store.set(dn(T), JSON.stringify({ txid: Be.txid, at: e.now() })), a = -1 / 0, je && (je = { ...je, at: -1 / 0 }), jt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => Sn("Confirm in the listening wallet…", async () => {
      var rt, yt, mt;
      const T = Ve(), y = Je();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !T) throw new Error("Unlock your player first.");
      if ((y == null ? void 0 : y.state) !== "claimed" || y.inscription === void 0) throw new Error("There is no record to send yet.");
      if (y.holds === !1) throw new Error("This record has already been sent.");
      if (y.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (Q(T)) throw new Error("Your record is already on its way.");
      const C = x.trim();
      if (!jn(C)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (C === T) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ke("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || l || g || ie().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await no();
      const { balance: G, nonce: K } = await e.chain.account(T);
      if (G < La) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const me = await (await xn()).request("listening.signSendRecord", { inscription: y.inscription, recipient: C, fee: La.toString(), nonce: K.toString(), balance: G.toString() }), Qe = oi(me.raw);
      if (me.from !== T || me.recipient !== C || me.inscription !== y.inscription || ((yt = (rt = Qe.payload) == null ? void 0 : rt.functionName) == null ? void 0 : yt.content) !== "transfer" || Er((mt = Qe.payload.functionArgs) == null ? void 0 : mt[2]).value !== C)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(me.raw, me.txid), e.store.set(I(T), JSON.stringify({ txid: me.txid, at: e.now() })), a = -1 / 0, je && (je = { ...je, at: -1 / 0 }), jt("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, T) => Sn("Confirm in the listening wallet…", async () => {
      var yt, mt, $n, Yn;
      const y = Ve();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (Z(y)[String(x)]) throw new Error("That is already on its way.");
      const C = String(T ?? "").trim();
      if (!jn(C)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (C === y) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ke("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (f || l || g || ie().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await no();
      const { balance: G, nonce: K } = await e.chain.account(y);
      if (G < La) throw new Error("Your player needs a little STX for the network fee.");
      const me = await (await xn()).request("listening.signSendRecord", { inscription: x, recipient: C, fee: La.toString(), nonce: K.toString(), balance: G.toString() }), Qe = oi(me.raw);
      if (me.from !== y || me.recipient !== C || me.inscription !== x || ((mt = (yt = Qe.payload) == null ? void 0 : yt.functionName) == null ? void 0 : mt.content) !== "transfer" || Er(($n = Qe.payload.functionArgs) == null ? void 0 : $n[0]).value !== String(x) || Er((Yn = Qe.payload.functionArgs) == null ? void 0 : Yn[2]).value !== C)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(me.raw, me.txid), e.store.set(le(y), JSON.stringify({ ...Z(y), [String(x)]: { txid: me.txid, at: e.now(), to: C } }));
      const rt = Je();
      (rt == null ? void 0 : rt.state) === "claimed" && rt.inscription === x && (e.store.set(I(y), JSON.stringify({ txid: me.txid, at: e.now() })), je && (je = { ...je, at: -1 / 0 })), a = -1 / 0, jt(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (x, T) => {
      var K, Be;
      const y = Ve();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first (under You).");
      if (ke("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      if (f || l || g || ie().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      if (x.shares && ke("perSong")) throw new Error("The listening wallet box needs an update before your player can buy this album. Try again shortly, or pay from a Stacks wallet.");
      const C = BigInt(x.amount), G = x.shares ? Am(mu(x.shares, x.memo).length) : x.split ? yf : gf;
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        await no();
        const { balance: me, nonce: Qe } = await e.chain.account(y);
        if (me < C + G) {
          const cr = (Po) => ao(Po).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${cr(me)} STX: this costs ${cr(C)} STX plus a ${cr(G)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const yt = await (await xn()).request("listening.signPurchase", {
          order: x.order,
          ...T ? { title: T } : {},
          to: x.to,
          amount: x.amount,
          memo: x.memo,
          ...x.shares ? { shares: x.shares } : x.split ? { split: x.split } : {},
          fee: G.toString(),
          nonce: Qe.toString(),
          balance: me.toString()
        }), mt = oi(yt.raw), $n = yt.from === y && yt.to === x.to && yt.amount === x.amount, Yn = (cr) => {
          var Po, ka, bo;
          return ((ka = (Po = mt.payload) == null ? void 0 : Po.functionName) == null ? void 0 : ka.content) === "send-many" && `${li(mt.payload.contractAddress)}.${(bo = mt.payload.contractName) == null ? void 0 : bo.content}` === cr;
        }, wo = () => {
          try {
            const cr = Er(mt.payload.functionArgs[0]).value, Po = mu(x.shares, x.memo), ka = (bo) => new TextDecoder().decode(Uint8Array.from((bo.replace(/^0x/, "").match(/../g) ?? []).map((Es) => parseInt(Es, 16))));
            return cr.length === Po.length && Po.every((bo, Es) => cr[Es].value.to.value === bo.to && String(cr[Es].value.ustx.value) === bo.ustx.toString() && ka(String(cr[Es].value.memo.value)) === bo.memo);
          } catch {
            return !1;
          }
        }, Li = x.shares ? Yn(x.shares.contract) && wo() : x.split ? Yn(x.split.contract) : Er((K = mt.payload) == null ? void 0 : K.recipient).value === x.to && String((Be = mt.payload) == null ? void 0 : Be.amount) === x.amount;
        if (!$n || !Li) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(yt.raw, yt.txid), a = -1 / 0, yt.txid;
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => Ee(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!Ve() && !ke("payFromPlayer"),
    /** The network fee for paying an order from the player: plain, split (plays included), or per song (more parts). */
    purchaseFee: (x) => typeof x == "boolean" ? x ? yf : gf : x.shares ? Am(mu(x.shares, x.memo ?? "").length) : x.split ? yf : gf,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = Ve();
      return x ? Z(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, T, y = {}) => {
      var K;
      const C = Ve();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !C) throw new Error("Unlock your player first.");
      if (ke("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const G = String(T ?? "").trim();
      if (!jn(G)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (G === C) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        const me = await (await xn()).request("listening.signGive", { release: x, to: G, ...y });
        if (((K = me == null ? void 0 : me.request) == null ? void 0 : K.release) !== x || me.request.to !== G || me.request.from !== C) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return me;
      } finally {
        d = null, e.changed();
      }
    },
    lock: () => Sn("Locking…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, jt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const T = String(x ?? "").trim();
      if (!(o != null && o.address)) return jt("", "Unlock the listening wallet first.");
      if (!jn(T)) return jt("", "Enter a standard mainnet address (it starts with SP).");
      if (T === o.address) return jt("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(ae(o.address), T), jt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(ae(o.address), ""), e.changed();
    },
    returnFunds: (x) => Sn("Check the return in the listening wallet…", async () => {
      if (!ba()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (To()) return Sc(x);
      const T = at();
      if (!T) throw new Error(B() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (T.kind !== "linked" && ke("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (H().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await ks({ mode: x, to: T.to, linked: T.kind === "linked" }), x === "all" && be(!1), jt(x === "all" ? T.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, wn = [], pr = 10, $i = 30 * 6e4;
  let go = !1, Ii = 0;
  const yo = (x) => e.now() < Ii && (x === "intro" || x === "locked" || x === "link" || x === "fund" && Ae()), rs = () => f || !!d || l || g, Bn = () => {
    wn.length && (wn.length = 0, e.changed());
  };
  async function Ci(x) {
    if (!wn.some((T) => T.id === x.id) && !F().some((T) => T.id === x.id) && (wn.push({ ...x, at: e.now() }), wn.length > pr && wn.shift()), rs() || H().length) {
      const T = wn.length;
      S = `Queued ${T === 1 ? "this song" : T + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await mo();
  }
  async function mo() {
    if (!go) {
      go = !0;
      try {
        for (; wn.length; ) {
          for (; wn.length && e.now() - wn[0].at > $i; ) wn.shift();
          if (!wn.length || rs() || await xa(wn[0]) === "wait") return;
          wn.shift();
        }
      } finally {
        go = !1, e.changed();
      }
    }
  }
  async function xa(x) {
    var T;
    f = !0;
    try {
      await Mr();
      const y = Br();
      if (y === "loading" || yo(y)) return "wait";
      if (y !== "ready" || !xe() || !(o != null && o.session) || o.session.playsLeft < 1 || !P) return "done";
      const C = Et();
      if (C ? F(Fe()).some((mt) => Ta.includes(mt.status)) : H().length) return "wait";
      $ || (await e.chain.verify(), $ = !0);
      const G = C ? Fe() : o.address, { balance: K, nonce: Be } = await e.chain.account(G);
      C ? u = { for: G, value: K, at: e.now() } : (i = K, a = e.now());
      const me = await e.chain.owner(pf, x.song);
      if (me === G || me === o.address || me === v()) return "done";
      const Qe = await s.request("listening.signPlay", {
        core: pf,
        song: x.song,
        receipt: x.id,
        fee: tt().toString(),
        nonce: Be.toString(),
        balance: K.toString(),
        ...C ? { from: "root" } : {}
      }), rt = {
        id: x.id,
        address: G,
        kind: "play",
        core: pf,
        song: x.song,
        recipient: me,
        amount: "50",
        fee: tt().toString(),
        nonce: Be.toString(),
        created: e.now(),
        status: "signed",
        raw: Qe.raw,
        txid: Qe.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(rt), se(rt);
      const yt = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await e.chain.broadcast(Qe.raw, Qe.txid), se({ ...rt, status: "pending" }), S = `♪ Paid ${yt}${C ? " from your main credits" : ""}`, L = "";
      } catch (mt) {
        se({ ...rt, status: Na(mt) ? "failed" : "unknown", note: mt.message, ...Na(mt) ? { raw: void 0 } : {} }), L = mt.message;
      }
      return o = await Kn(s), "done";
    } catch (y) {
      const C = y instanceof Error ? y.message : "payment unavailable";
      return (T = pe()) != null && T.player ? (S = "Payment is taking a moment: " + C, "wait") : (S = "This song played free: " + C, "done");
    } finally {
      f = !1, e.changed();
    }
  }
  function As(x) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Br()) || ke("like") ? !1 : (er(x), !0);
  }
  async function er(x) {
    const T = x.title ? `“${x.title}”` : `song #${x.song}`, y = (Yn) => {
      var wo;
      L = Yn, S = "";
      try {
        (wo = e.likeFailed) == null || wo.call(e, x.song);
      } catch {
      }
      e.changed();
    }, C = ht(), G = Br(), K = v(), Be = C && (G === "fund" || G === "over") ? "ready" : G, me = B() ? Fe() : K;
    if (Be === "locked") {
      w = { ...x, at: e.now() }, jt(`Unlock to like ${T}. It sends straight after.`);
      return;
    }
    if (Be === "wrong-wallet") return y(Bo());
    if (Be === "link") return y("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (B() && ke("standalone")) return y("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Be === "fund") return y("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Be === "over") return y("Return the excess first: the listening wallet holds more than 1 STX.");
    if (C) {
      await j(!0);
      const Yn = Ee();
      if (He(Yn))
        return e.changed(), y(qu);
    }
    if (Be !== "ready" || !me) return y("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return y("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!P) return y("Pay-per-play is running in another tab. Like from that tab.");
    const Qe = F(Fe()).find((Yn) => Yn.kind === "like" && Yn.song === x.song);
    if (Qe && Ta.includes(Qe.status))
      return y(`Your last like for ${T} is still on its way. It can change again once it confirms.`);
    if (l) return y("One like at a time: your last one is still being sent.");
    if ((Qe == null ? void 0 : Qe.status) === "confirmed" && e.now() - (Qe.confirmedAt ?? 0) < vT)
      return y(`Your like for ${T} has only just confirmed. Try again in a moment.`);
    let rt;
    g = !0;
    try {
      rt = e.likeState ? (await e.likeState(me, x.song)).by : x.likedBy ?? [];
    } catch {
      rt = x.likedBy;
    } finally {
      g = !1;
    }
    if (!rt) return y(`Could not check ${T} right now. Try the heart again.`);
    const yt = Fe(), $n = ((Qe == null ? void 0 : Qe.status) === "confirmed" && typeof Qe.liked == "boolean" && e.now() - (Qe.confirmedAt ?? Qe.created) < 5 * 6e4 ? Qe.liked : void 0) ?? rt.includes(yt);
    if (!$n && rt.some((Yn) => Yn !== yt)) return y(B() ? `${T} was liked from another wallet of yours. Unlike it there.` : `${T} was liked from your main wallet${rt.includes(K) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await os({ song: x.song, liked: !$n, title: x.title, artist: x.artist });
  }
  async function os(x) {
    var C, G, K;
    if (l) {
      jt("Still sending your last like. Try again in a moment.");
      return;
    }
    l = !0;
    const T = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, y = e.wait ?? ((Be) => new Promise((me) => setTimeout(me, Be)));
    try {
      jt(`${x.liked ? "Liking" : "Unliking"} ${T}…`);
      const Be = e.now() + 12e4;
      for (; f || (ht() ? F(Fe()).some(($n) => Ta.includes($n.status)) : H().length); ) {
        if (e.now() > Be) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await y(5e3), await Mr(!0);
      }
      if (!ht() && Br() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const me = Fe(), { balance: Qe, nonce: rt } = await e.chain.account(me);
      if (ht() ? u = { for: me, value: Qe, at: e.now() } : (i = Qe, a = e.now()), He(Qe)) throw new Error(qu);
      const yt = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: Ye().toString(),
        nonce: rt.toString(),
        balance: Qe.toString()
      }), mt = {
        id: mf(),
        address: me,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: Ye().toString(),
        nonce: rt.toString(),
        created: e.now(),
        status: "signed",
        raw: yt.raw,
        txid: yt.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(mt), se(mt);
      try {
        await e.chain.broadcast(yt.raw, yt.txid), se({ ...mt, status: "pending" }), S = `${x.liked ? "♥ Liked" : "Unliked"} ${T}`, L = "";
        try {
          (C = e.likeSent) == null || C.call(e, x.song, x.liked);
        } catch {
        }
      } catch ($n) {
        if (se({ ...mt, status: Na($n) ? "failed" : "unknown", note: $n.message, ...Na($n) ? { raw: void 0 } : {} }), L = $n.message, Na($n)) try {
          (G = e.likeFailed) == null || G.call(e, x.song);
        } catch {
        }
      }
      o = await Kn(s);
    } catch (Be) {
      L = "Like not sent: " + (Be instanceof Error ? Be.message : "the listening wallet is unavailable");
      try {
        (K = e.likeFailed) == null || K.call(e, x.song);
      } catch {
      }
    } finally {
      l = !1, e.changed(), mo();
    }
  }
  return { snapshot: ma, refresh: Mr, onListened: Ci, heart: As, toggleLike: er, ...vr };
}
const I2 = ["Connect", "Passkey", "Link & fund", "Listen"], C2 = ["Passkey", "Add 1 STX", "Listen"], Gh = (e) => e ? C2 : I2;
function ET(e) {
  if (e.solo) return $T(e);
  const t = I2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function $T(e) {
  const t = C2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function IT(e, t) {
  return !t || t.at >= Gh(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const CT = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, LT = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function Cm(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !LT(r.id)));
}
const TT = {}, NT = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, BT = (e) => {
  const t = TT;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, _T = (e) => `/hiro/${e}`, MT = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, L2 = (e) => {
  const t = BT(e);
  if (t)
    return [MT(t)];
  const n = NT[e];
  return typeof window < "u" ? [`${window.location.origin}${_T(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, PT = {}, Lm = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, HT = "xtrata.log.enabled", OT = "xtrata.log.level", UT = "xtrata.log.tags", DT = "xtrata.log.dedupe", ql = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, FT = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, jT = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, RT = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, zT = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, VT = () => {
  const e = PT ?? {}, t = ql(HT) ?? e.VITE_LOG_ENABLED, n = ql(OT) ?? e.VITE_LOG_LEVEL, r = ql(UT) ?? e.VITE_LOG_TAGS, s = ql(DT) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: FT(t),
    level: jT(n) ?? "warn",
    tags: zT(r),
    dedupe: RT(s)
  };
}, XT = (e, t, n) => !e.enabled || Lm[n] < Lm[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), T2 = (e, t, n, r) => {
  const s = VT();
  if (!XT(s, t, e) || YT(s.dedupe, e, t, n))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, Lc = /* @__PURE__ */ new Set();
let Tm = null;
const GT = 800, qT = (e) => e.replace(/\s+/g, " ").trim(), KT = (e, t, n, r) => [
  `level:${e}`,
  `tag:${t}`,
  `msg:${qT(n)}`
].join("|"), YT = (e, t, n, r, s) => {
  if (Tm !== e && (Lc.clear(), Tm = e), !e || t === "debug")
    return !1;
  const o = KT(t, n, r);
  return Lc.has(o) ? !0 : (Lc.add(o), Lc.size > GT && Lc.clear(), !1);
}, qh = (e, t, n) => T2("debug", e, t, n), Nm = (e, t, n) => T2("warn", e, t, n), b0 = {}, WT = "https://explorer.hiro.so", JT = {
  mainnet: ["https://api.bnsv2.com"],
  testnet: ["https://api.bnsv2.com/testnet"]
}, ZT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, QT = (e) => {
  const t = b0;
  return e === "testnet" ? t.VITE_STACKS_EXPLORER_BASE_TESTNET || t.VITE_STACKS_EXPLORER_BASE : t.VITE_STACKS_EXPLORER_BASE_MAINNET || t.VITE_STACKS_EXPLORER_BASE;
}, eN = (e) => {
  const t = b0;
  return e === "testnet" ? t.VITE_BNSV2_API_BASE_TESTNET || t.VITE_BNSV2_API_BASE : t.VITE_BNSV2_API_BASE_MAINNET || t.VITE_BNSV2_API_BASE;
}, tN = () => "/explorer", nN = (e) => `/bnsv2/${e}`, N2 = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, rN = (e) => {
  const t = QT(e);
  return t ? [N2(t)] : typeof window < "u" ? [`${window.location.origin}${tN()}`] : [WT];
}, oN = (e) => {
  const t = b0, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : ZT[e];
}, sN = (e) => {
  const t = eN(e);
  if (t)
    return [N2(t)];
  const n = JT[e];
  if (typeof window < "u") {
    const r = `${window.location.origin}${nN(e)}`;
    return [r, ...n.filter((s) => s !== r)];
  }
  return n;
}, iN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, aN = "v5", cN = (e) => e.trim().toLowerCase(), B2 = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return iN.test(n) ? n : null;
}, lN = (e) => `xtrata.bns.${aN}.${e.network}.${e.kind}.${cN(
  e.value
)}`, uN = (e) => e.replace(/\/+$/, ""), dN = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), Bm = (e) => {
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
}, Ba = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, fN = (e) => {
  var u, d;
  let t;
  try {
    t = Er(yC(e));
  } catch {
    return null;
  }
  const n = Ba(t);
  if (!n || n.success === !1)
    return null;
  const r = Ba(n.value), s = Ba(r == null ? void 0 : r.value), o = Ba(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Bm((u = Ba(o.name)) == null ? void 0 : u.value), a = Bm((d = Ba(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : B2(`${i}.${a}`);
}, hN = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${uN(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [t2(HS(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : fN(o.result);
}, pN = async (e) => {
  const t = e.address.trim();
  if (!pi(t))
    return null;
  const n = oN(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of L2(e.network))
    try {
      return await hN({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return qh("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: dN(r)
  }), null;
}, gN = 2, wf = 2, yN = 400, mN = 1200, wN = 120, bN = 1e4, SN = 3, _2 = 1e4, xN = 6e4, _m = 6 * 60 * 60 * 1e3, kN = (e) => new Promise((t) => {
  setTimeout(t, e);
}), yi = (e) => {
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
class uc extends Error {
  constructor(n, r) {
    super(`BNS calls paused for ${n}ms`);
    Ni(this, "retryAfterMs");
    Ni(this, "scope");
    this.name = "BnsBackoffError", this.retryAfterMs = n, this.scope = r;
  }
}
const M2 = (e) => {
  const t = yi(e).toLowerCase();
  return t.includes("429") || t.includes("too many requests") || t.includes("rate limit");
}, vN = (e) => {
  const n = yi(e).match(/\((\d{3})\)/);
  if (!n)
    return null;
  const r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}, AN = (e) => {
  const t = yi(e).toLowerCase();
  return t.includes("failed to fetch") || t.includes("networkerror") || t.includes("timeout") || t.includes("cors") || t.includes("access-control-allow-origin");
}, P2 = (e) => {
  if (e instanceof uc || M2(e) || AN(e))
    return !0;
  const t = vN(e);
  return t !== null && t >= 500 && t < 600;
}, Mm = /* @__PURE__ */ new Map(), EN = (e) => {
  var n;
  return ((n = e.split(":")[0]) == null ? void 0 : n.trim().toLowerCase()) || "default";
}, S0 = (e) => {
  const t = Mm.get(e);
  if (t)
    return t;
  const n = {
    failureCount: 0,
    failureWindowStart: 0,
    backoffUntil: 0,
    backoffMs: _2
  };
  return Mm.set(e, n), n;
}, Kh = (e) => Math.max(0, S0(e).backoffUntil - Date.now()), Pm = (e) => Kh(e) > 0, $N = (e) => {
  const t = S0(e);
  t.failureCount = 0, t.failureWindowStart = 0, t.backoffUntil = 0, t.backoffMs = _2;
}, IN = (e, t) => {
  if (!P2(t))
    return;
  const n = S0(e), r = Date.now();
  r - n.failureWindowStart > bN && (n.failureWindowStart = r, n.failureCount = 0), n.failureCount += 1, !(n.failureCount < SN) && (n.failureCount = 0, n.failureWindowStart = r, !(r < n.backoffUntil) && (n.backoffUntil = r + n.backoffMs, n.backoffMs = Math.min(
    xN,
    Math.floor(n.backoffMs * 1.6)
  )));
}, CN = (e, t, n) => {
  const r = t ? Math.max(n, mN) : n, s = Math.floor(Math.random() * wN);
  return r * Math.pow(2, e) + s;
};
let Kl = 0;
const Hm = [], LN = async (e) => new Promise((t, n) => {
  const r = () => {
    Kl += 1, e().then(t).catch(n).finally(() => {
      Kl = Math.max(0, Kl - 1);
      const s = Hm.shift();
      s && s();
    });
  };
  if (Kl < gN) {
    r();
    return;
  }
  Hm.push(r);
}), x0 = async (e) => {
  var r;
  const t = EN(e.context);
  if (Pm(t))
    throw new uc(Kh(t), t);
  let n = null;
  for (let s = 0; s <= wf; s += 1) {
    if ((r = e.signal) != null && r.aborted)
      throw new Error("BNS request aborted");
    try {
      const o = await LN(e.task);
      return $N(t), o;
    } catch (o) {
      n = o;
      const i = M2(o);
      if (IN(t, o), (i || s >= wf) && qh("bns", "BNS request failed", {
        context: e.context,
        scope: t,
        attempt: s,
        rateLimited: i,
        error: yi(o)
      }), s >= wf)
        break;
      const a = CN(s, i, yN);
      await kN(a);
    }
  }
  throw qh("bns", "BNS request exhausted retries", {
    context: e.context,
    scope: t,
    error: yi(n)
  }), n && P2(n) && Pm(t) ? new uc(Kh(t), t) : n instanceof Error ? n : new Error(yi(n));
}, Yl = "bnsv2-api", Om = "hiro-names-api", bf = "explorer-html", Um = /\/address\/([A-Z0-9]{40,64})(?:[?"'/<#]|$)/gi, Dm = /"(?:address|owner|owner_address|principal)"\s*:\s*"([A-Z0-9.]+)"/gi, Fm = /\b(S[PTMN][A-Z0-9]{38})\b/g, H2 = (e) => e.replace(/\/+$/, ""), zi = (e) => {
  const t = e.trim();
  if (!t)
    return null;
  const n = t.split(".")[0] ?? t;
  return pi(n) ? n : null;
}, TN = (e) => {
  const t = /* @__PURE__ */ new Set();
  Um.lastIndex = 0;
  let n = null;
  for (; (n = Um.exec(e)) !== null; ) {
    const o = zi(n[1] ?? "");
    o && t.add(o);
  }
  Dm.lastIndex = 0;
  let r = null;
  for (; (r = Dm.exec(e)) !== null; ) {
    const o = zi(r[1] ?? "");
    o && t.add(o);
  }
  Fm.lastIndex = 0;
  let s = null;
  for (; (s = Fm.exec(e)) !== null; ) {
    const o = zi(s[1] ?? "");
    o && t.add(o);
  }
  return Array.from(t.values())[0] ?? null;
}, Vc = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, O2 = (e) => {
  const t = Vc(e);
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
    const i = zi(o);
    if (i)
      return i;
  }
  const r = (o) => {
    if (!o)
      return null;
    if (typeof o == "string") {
      const d = zi(o);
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
    const i = Vc(o);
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
      const f = zi(d);
      if (f)
        return f;
    }
    const u = i.addresses;
    if (Array.isArray(u))
      for (const d of u) {
        const f = Vc(d);
        if (!f || typeof f.address != "string")
          continue;
        const l = typeof f.network == "string" ? f.network.trim().toLowerCase() : "";
        if (l && l !== "stx" && l !== "stacks" && l !== "stacks-mainnet" && l !== "stacks-testnet")
          continue;
        const g = zi(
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
}, U2 = async (e, t, n) => {
  const r = t.startsWith("/") ? t : `/${t}`, s = `${H2(e)}${r}`, o = await fetch(s, {
    method: "GET",
    headers: { accept: "application/json" },
    signal: n
  });
  if (o.status === 404)
    return { status: "not-found", json: null };
  if (!o.ok)
    throw new Error(`BNS API lookup failed (${o.status})`);
  return { status: "ok", json: await o.json() };
}, NN = async (e, t, n, r) => {
  const s = t.startsWith("/") ? t : `/${t}`, o = s.includes("?") ? "&" : "?", i = `${H2(e)}${s}${o}chain=${encodeURIComponent(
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
}, bu = /* @__PURE__ */ new Map(), Sf = /* @__PURE__ */ new Map(), BN = (e) => {
  const t = Date.now(), n = bu.get(e);
  if (n) {
    if (t - n.updatedAt < _m)
      return n;
    bu.delete(e);
  }
  if (typeof window > "u" || !window.localStorage)
    return null;
  try {
    const r = window.localStorage.getItem(e);
    if (!r)
      return null;
    const s = JSON.parse(r);
    return !s || typeof s.updatedAt != "number" ? null : t - s.updatedAt >= _m ? (window.localStorage.removeItem(e), null) : (bu.set(e, s), s);
  } catch {
    return null;
  }
}, _N = (e, t) => {
  const n = { value: t, updatedAt: Date.now() };
  if (bu.set(e, n), !(typeof window > "u" || !window.localStorage))
    try {
      window.localStorage.setItem(e, JSON.stringify(n));
    } catch {
    }
}, MN = async (e, t) => {
  const n = Sf.get(e);
  if (n)
    return n;
  const r = t().finally(() => Sf.delete(e));
  return Sf.set(e, r), r;
}, PN = async (e) => {
  let t = null;
  const n = L2(e.network);
  for (const r of n)
    try {
      const s = await x0({
        task: () => U2(
          r,
          `/v1/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Om}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = O2(s.json);
      if (!o)
        continue;
      return {
        name: e.name,
        address: o,
        source: Om
      };
    } catch (s) {
      if (t = s, s instanceof uc)
        break;
    }
  if (t)
    throw t;
  return null;
}, HN = async (e) => {
  let t = null;
  const n = sN(e.network);
  for (const r of n)
    try {
      const s = await x0({
        task: () => U2(
          r,
          `/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Yl}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = Vc(s.json), i = Vc(o == null ? void 0 : o.data), a = i && typeof i.is_valid == "boolean" ? i.is_valid : !0, u = i && typeof i.revoked == "boolean" ? i.revoked : !1, d = o && typeof o.status == "string" ? o.status.trim().toLowerCase() : "";
      if (!a || u || d && d !== "active")
        return {
          name: e.name,
          address: null,
          source: Yl
        };
      const f = O2(s.json);
      return f ? {
        name: e.name,
        address: f,
        source: Yl
      } : {
        name: e.name,
        address: null,
        source: Yl
      };
    } catch (s) {
      if (t = s, s instanceof uc)
        break;
    }
  if (t)
    throw t;
  return null;
}, ON = async (e) => {
  let t = null, n = !1;
  const r = rN(e.network);
  for (const s of r)
    try {
      const o = await x0({
        task: () => NN(
          s,
          `/name/${encodeURIComponent(e.name)}`,
          e.network,
          e.signal
        ),
        context: `${bf}:name:${e.name}`,
        signal: e.signal
      });
      if (o.status === "not-found") {
        n = !0;
        continue;
      }
      const i = TN(o.html);
      if (!i) {
        n = !0;
        continue;
      }
      if (!pi(i)) {
        Nm("bns", "Explorer name resolved to non-Stacks address", {
          name: e.name,
          address: i,
          source: bf
        }), n = !0;
        continue;
      }
      return {
        name: e.name,
        address: i,
        source: bf
      };
    } catch (o) {
      if (t = o, o instanceof uc)
        break;
      continue;
    }
  if (t)
    throw Nm("bns", "Explorer name lookup failed", {
      name: e.name,
      error: yi(t)
    }), t;
  return n ? { name: e.name, address: null, source: null } : { name: e.name, address: null, source: null };
}, UN = async (e) => {
  const t = B2(e.name);
  if (!t)
    return { name: e.name.trim(), address: null, source: null };
  const n = lN({
    network: e.network,
    kind: "name",
    value: t
  }), r = BN(n);
  return r ? r.value : MN(n, async () => {
    let s = null, o = null, i = null;
    try {
      s = await HN({
        name: t,
        network: e.network,
        signal: e.signal
      });
    } catch (a) {
      o = a;
    }
    if (!s)
      try {
        s = await PN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        i = a;
      }
    if (!s)
      try {
        s = await ON({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (a) {
        throw o || i || a;
      }
    if (!s) {
      const a = o ?? i;
      throw a instanceof Error ? a : new Error(yi(a));
    }
    return _N(n, s), s;
  });
};
function DN(e, t, n = {}) {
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
const jm = Object.freeze({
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
}), Rm = Object.freeze({ 139: "melophonic" });
function zm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(jm, n) ? jm[n] : Object.hasOwn(Rm, n) ? Rm[n] : t;
}
const Vm = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Xm(e, t = "") {
  return Object.hasOwn(Vm, String(e)) ? Vm[String(e)] : t;
}
const Mc = FL, FN = "Create a prefunded Xtrata radio gift batch", jN = (e) => ({
  domain: fr({ name: qt(m0), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: qt(FN),
    creator: qt(e.creator),
    count: Fn(e.count),
    amount: Fn(BigInt(e.amount)),
    label: qt(e.label),
    issued: Fn(e.issued),
    ...e.player ? { player: qt(e.player) } : {}
  })
}), D2 = (e, t, n = fo) => Tn + BigInt(e) * Gn(n) + (t ? Id : 0n), RN = (e, t = fo) => Number((y0 - Tn - (e ? Id : 0n)) / Gn(t)), F2 = (e, t) => BigInt(e) * (t + Vu);
function zN(e, t, n, r = fo) {
  const s = n ? Id : 0n, o = t > Tn + s ? t - Tn - s : 0n, i = Number(o / Gn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * zu,
    fees: BigInt(i) * r,
    reserve: Tn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: Vu,
    perCopy: t + Vu,
    total: F2(e, t)
  };
}
const VN = (e) => e >= m2 && e <= y0, XN = 90, Gm = [30, 90], GN = "Extend my prefunded Xtrata radio gift batches; no spending permission", qN = (e) => ({
  domain: fr({ name: qt(m0), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({ purpose: qt(GN), creator: qt(e.creator), batch: qt(e.batch), days: Fn(e.days), issued: Fn(e.issued) })
}), Xc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Wl = (e) => typeof e == "string" && Xc.some((t) => t.id === e), Vi = (e) => Xc.find((t) => t.id === e), KN = (e) => Xc.find((t) => e >= t.min) ?? Xc[Xc.length - 1];
function YN(e, t = fo) {
  return KN(e <= Tn ? 0 : Number((e - Tn) / Gn(t)));
}
const j2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], WN = "1000 Players";
function k0(e = Mc) {
  const t = [];
  for (const n of j2) {
    const r = D2(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${WN} ${String(i).padStart(2, "0")}`, amount: r, deposit: F2(o, r) });
    }
  }
  return t;
}
const v0 = (e = k0()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: j2.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), JN = 23 * 36e5, qm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function ZN(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < JN ? "unpaid" : "todo";
}
function QN(e, t, n) {
  var a;
  const r = t.filter((u) => u.label === e.label && u.player === null && u.count === e.count && u.amount === e.amount.toString() && u.codes.length === e.count).map((u) => ({ b: u, state: ZN(u, n) })).filter((u) => u.state !== "todo").sort((u, d) => qm(d.state) - qm(u.state) || d.b.at - u.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Km(e, t, n = k0()) {
  var d;
  const r = n.map((f) => QN(f, e, t)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = v0(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const u = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: u, codes: u ? i : [], problems: s };
}
function eB(e, t = k0()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = v0(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var l;
    const f = (l = n.tiers) == null ? void 0 : l.find((g) => g.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${Vi(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), u = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return u ? { ok: u, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: u, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Ym = 1800, xf = /* @__PURE__ */ new Map();
async function Yh(e) {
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
function tB(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = xf.get(e), u = !!a && a.until > Date.now();
    o.textContent = u ? a.label : t, o.classList.toggle("is-done", u && a.ok), o.classList.toggle("is-failed", u && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      xf.set(e, { ...a, until: Date.now() + Ym });
      for (const u of document.querySelectorAll("button[data-feedback]"))
        u.dataset.feedback === e && (u.textContent = a.label, u.classList.remove("is-done", "is-failed", "is-pop"), u.offsetWidth, u.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        xf.delete(e), s();
      }, Ym + 50);
    }
  }, o;
}
const Yr = (e, t, n, r, s) => tB(e, t, async () => await Yh(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Ku() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Bi = "xtrata.radio.gift.incoming.v1", Wm = (e) => "xtrata.radio.gift.mine.v1:" + e, Jm = (e) => "xtrata.radio.gift.batches.v1:" + e, Ge = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pn = (e, t, n = "") => {
  const r = Ge("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Tc = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Hr = (e) => ao(e).replace(/\.?0+$/, "");
function nB(e) {
  let t = null;
  const n = (I) => [5e3, 1e4, 2e4, 3e4][I] ?? 6e4, r = (() => {
    try {
      const I = new URL(location.href), Q = new URLSearchParams(I.hash.slice(1)).get("gift") ?? I.searchParams.get("gift");
      return Q !== null && (I.searchParams.delete("gift"), history.replaceState(null, "", I.pathname + (I.search || ""))), xm(Q) ? Q : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const I = JSON.parse(e.store.get(Bi) || "null");
      return xm(I == null ? void 0 : I.code) ? I.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Bi, JSON.stringify({ code: o, at: e.now() }));
    let I = 0;
    const Q = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (le) => {
      const Z = await le.json().catch(() => ({}));
      if (le.status === 404) {
        e.store.set(Bi, null), t = { ...t, error: (Z == null ? void 0 : Z.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!le.ok) throw new Error("busy");
      const ee = Z;
      t = { ...t, view: ee, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ee.status) && e.store.set(Bi, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void Q(), n(I++)));
    });
    Q();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const I = t == null ? void 0 : t.view;
    return !(I != null && I.player) || !i() ? null : { player: I.player, from: l(I), plays: Cc(BigInt(I.amount)) };
  }, u = () => {
    const I = t == null ? void 0 : t.view;
    return !I || I.player || !i() ? null : { plays: Cc(BigInt(I.amount)), from: I.from ? e.who(I.from) : null };
  }, d = () => {
    const I = t == null ? void 0 : t.code;
    if (!I) return [];
    const Q = `${location.origin}${location.pathname}#gift=${I}`;
    return [Yr("gift-pass-on", "Copy the link to pass on", () => Q, "primary", e.changed)];
  }, f = () => {
    t = null, e.store.set(Bi, null), e.changed();
  }, l = (I) => I.from ? e.who(I.from) : I.label ? `Xtrata Radio · ${I.label}` : "Xtrata Radio";
  let g = {};
  const w = (I) => {
    if (g.box) return g.box;
    const Q = Ge("div", "", "ppp-gift-check");
    g.box = Q;
    const le = () => {
      const Z = window.turnstile;
      !Z || g.rendered || (g.rendered = !0, Z.render(Q, { sitekey: I, callback: (ee) => {
        g.token = ee, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) le();
    else {
      const Z = document.createElement("script");
      Z.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", Z.async = !0, Z.onload = le, document.head.append(Z);
    }
    return Q;
  }, k = (I) => {
    queueMicrotask(() => void I());
  };
  let S;
  async function L(I) {
    var Z, ee, ve, Je, Xe, Me, Nt, ct, Et;
    if (!t || t.claiming || !I.listening) return;
    const Q = !!((Z = t.view) != null && Z.player);
    if (Q && !I.root) return;
    t.claiming = !0, t.error = void 0, (ee = e.claiming) == null || ee.call(e, !0), e.changed();
    const le = async (Gt) => {
      const Ft = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...Gt })
      });
      return { res: Ft, r: await Ft.json().catch(() => ({})) };
    };
    try {
      let Gt = 0, Ft = I.listening, $t;
      if (Q) {
        const hn = Number((ve = await e.json("/radio/gift/slots?root=" + encodeURIComponent(I.root))) == null ? void 0 : ve.next);
        if (!Number.isSafeInteger(hn) || hn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Gt = hn;
        for (let To = 0; ; To++) {
          const Fr = await e.album.bind(Gt);
          if (Ft = Fr.address, $t = await le({ wallet: Ft, binding: Fr }), $t.res.status === 409 && /just taken/.test(((Je = $t.r) == null ? void 0 : Je.error) || "") && To < 5) {
            Gt += 1;
            continue;
          }
          break;
        }
      } else $t = await le({ wallet: Ft });
      const { res: mn, r: qn } = $t;
      if (mn.status === 503 && /sending another gift/.test((qn == null ? void 0 : qn.error) || "")) {
        t.waiting = !0, (Xe = e.claiming) == null || Xe.call(e, !0), clearTimeout(S), S = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!mn.ok) {
        const hn = String((qn == null ? void 0 : qn.error) || "");
        if (mn.status === 404 || mn.status === 410 || mn.status === 409 && /already had a gift|brand-new|already have this album/.test(hn))
          throw e.store.set(Bi, null), new Error(hn || "This gift cannot be opened.");
        if (mn.status === 429 || mn.status === 403 || mn.status === 400 && !/wallet number/i.test(hn)) throw new Error(hn || `Could not open the gift (${mn.status}).`);
        const Fr = /topping up/.test(hn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(hn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(hn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Fr), { retry: !0, slow: /topping up|not paid for yet/.test(hn) });
      }
      t.done = !0, e.store.set(Bi, null), Q ? await e.album.arrived(Gt, Ft, qn.txid, BigInt(qn.amount)) : e.giftSent(qn.txid, BigInt(qn.amount));
    } catch (Gt) {
      const Ft = Gt, $t = Ft.name === "TypeError" || Ft.name === "AbortError" || Ft.name === "TimeoutError" || /wallet number/i.test(Ft.message);
      if (Ft.retry || $t) {
        const mn = t.tries ?? 0;
        t.tries = mn + 1, t.retry = { text: Ft.retry ? Ft.message : "Still sending your gift… the network is slow, trying again." }, (Me = e.claiming) == null || Me.call(e, !0), clearTimeout(S), S = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, Ft.slow ? 6e4 : n(mn));
      } else
        t.error = Ft.message, (Nt = e.claiming) == null || Nt.call(e, !1);
      g.token = void 0;
      try {
        (Et = (ct = window.turnstile) == null ? void 0 : ct.reset) == null || Et.call(ct, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let U = null;
  function D(I) {
    if (!I.listening || !I.depositPending || I.step !== "fund")
      return U = null, [];
    if (!U || U.wallet !== I.listening || e.now() - U.at > 3e4) {
      const le = I.listening;
      U = { ...(U == null ? void 0 : U.wallet) === le ? U : {}, wallet: le, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(le)).then((Z) => {
        var ee, ve;
        (U == null ? void 0 : U.wallet) === le && (U.state = (ee = Z == null ? void 0 : Z.gift) == null ? void 0 : ee.state, U.problem = ((ve = Z == null ? void 0 : Z.gift) == null ? void 0 : ve.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(U.state === "sending" && U.problem)) return [];
    const Q = Ge("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return Q.title = `Network reply: ${U.problem}`, [Q];
  }
  function A(I, Q, le = !1) {
    var Me, Nt;
    const Z = Q.player, ee = BigInt(Q.amount), ve = le ? [] : [Ge("p", `🎁 ${l(Q)} sent you “${Z.title}”${Z.subtitle ? ` by ${Z.subtitle}` : ""}: ${Ur(Z).length} ${Ur(Z).length === 1 ? "song" : "songs"} and ${Cc(ee).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!I.root && ["fund", "ready", "over", "link"].includes(I.step))) {
      if (le) return ve;
      if (ve.push(Ge("p", I.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : I.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), I.step === "intro") {
        const ct = document.createElement("details");
        ct.className = "ppp-how";
        const Et = document.createElement("summary");
        Et.textContent = "How does this work?", ct.append(Et, Ge("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), ve.push(ct);
      }
      return ve;
    }
    if (I.walletCannotAlbums)
      return ve.push(Ge("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), ve;
    const Xe = (Nt = (Me = I.gate) == null ? void 0 : Me.gifts) == null ? void 0 : Nt.turnstileSiteKey;
    return Xe && !g.token ? ve.push(Ge("p", "One quick check and it is yours:", "ppp-mute"), w(Xe)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => L(I)), ve.push(...E(I, "Sending your album…")), ve;
  }
  function E(I, Q) {
    const le = [];
    return t.claiming || t.waiting ? le.push(Ge("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : Q, "ppp-cyan")) : t.retry && le.push(Ge("p", t.retry.text, "ppp-warn"), Pn("Try now", () => {
      clearTimeout(S), t.retry = void 0, L(I);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? le.push(Ge("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : t.error && le.push(Ge("p", t.error, "ppp-bad"), Pn("Try again", () => {
      t.error = void 0, L(I);
    })), le;
  }
  const N = (I) => {
    var Q;
    return !!t && !t.done && !t.error && i() && !!I.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !I.linked && !I.creditedTo && (I.createdHere || I.brandNew || !!((Q = t.view) != null && Q.player)) && (I.balance ?? 0n) === 0n && !I.entries.length);
  };
  function X(I, Q = {}) {
    var Ft, $t, mn, qn;
    const le = D(I);
    if (!t || ["off", "elsewhere"].includes(I.step)) return le;
    const Z = t.view;
    if (t.error && !Z) return [Ge("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!Z) return [Ge("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return le;
    if (Z.status === "claimed" || Z.status === "claiming") return [Ge("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(Z.status)) return [Ge("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (Z.status === "pending-deposit") return [Ge("p", `🎁 ${l(Z)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (Z.player) return [...A(I, Z, !!Q.bare), ...le];
    const ee = !!I.listening && (!(I.createdHere || I.brandNew) || !!I.linked || !!I.creditedTo || (I.balance ?? 0n) > 0n || I.entries.length > 0), ve = ee ? ((Ft = e.claimNew) == null ? void 0 : Ft.call(e, I)) ?? null : null, Je = ve ? (($t = e.replaceOld) == null ? void 0 : $t.call(e, I)) ?? null : null;
    if (ve && Je)
      return [
        Ge("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Pn("Replace my old player", Je, "primary"),
        Pn("Keep both players", ve, "quiet"),
        Pn("Not now", f, "quiet")
      ];
    if (ve)
      return [
        Ge("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Pn("Claim it as a new player", ve, "primary"),
        Pn("Not now", f, "quiet")
      ];
    if (ee)
      return [Ge("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")];
    const Xe = BigInt(Z.amount), Me = Cc(Xe).toLocaleString(), Nt = Ge(
      "p",
      `🎁 ${l(Z)} sent you ${Hr(Xe)} STX of on-chain music: about ${Me} paid plays.`,
      "ppp-gift"
    ), ct = Q.bare ? [] : [Nt], Et = !!I.listening && (I.createdHere || I.brandNew) && !I.linked && !I.creditedTo && I.step === "fund" && (I.balance ?? 1n) === 0n && !I.depositPending && !I.entries.length, Gt = (qn = (mn = I.gate) == null ? void 0 : mn.gifts) == null ? void 0 : qn.turnstileSiteKey;
    return Et ? (Gt && !g.token ? ct.push(Ge("p", "One quick check and it is yours:", "ppp-mute"), w(Gt)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => L(I)), ct.push(...E(I, "Sending your gift…"))) : I.step === "intro" ? Q.bare || ct.push(Ge("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : I.listening && I.linked ? ct.push(Ge("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")) : I.listening && (I.balance ?? 0n) > 0n && ct.push(Ge("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", f, "quiet")), ct;
  }
  async function re(I, Q, le) {
    var Z;
    try {
      const ee = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(I));
      if ((Z = ee == null ? void 0 : ee.gift) != null && Z.returnTo) return { ok: !0, funder: ee.gift.returnTo, txId: ee.gift.txid ?? void 0, amount: ee.gift.amount, distinct: 1 };
    } catch {
      if (le) return { ok: !1 };
    }
    return Q();
  }
  const R = Ge("div", "", "ppp-gift-fold");
  let M = 250000n, b = "", _ = "";
  const W = (I) => {
    try {
      const Q = JSON.parse(e.store.get(Wm(I)) || "[]");
      return Array.isArray(Q) ? Q : [];
    } catch {
      return [];
    }
  }, z = (I, Q) => e.store.set(Wm(I), JSON.stringify(Q.slice(0, 50)));
  async function q(I) {
    const Q = W(I);
    for (const le of Q)
      if (!(le.view && ["claimed", "refunded", "expired"].includes(le.view.status)))
        try {
          le.view = !le.view || le.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: le.id, ...le.txid ? { txid: le.txid } : {} }) }) : await e.json("/radio/gift?id=" + le.id), le.error = void 0;
        } catch (Z) {
          le.error = Z.message;
        }
    z(I, Q), e.changed();
  }
  async function J(I) {
    if (b) return;
    b = "Starting your gift…", _ = "", e.changed();
    let Q = null;
    try {
      Q = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: I, amount: M.toString() }) });
      const le = W(I);
      le.unshift({ id: Q.id, code: Q.code, amount: M.toString(), at: e.now() }), z(I, le), b = "Approve the gift in your wallet…", e.changed();
      const Z = await e.pay(I, Q.depositTo, BigInt(Q.deposit), Q.memo), ee = W(I), ve = ee.find((Je) => Je.id === Q.id);
      ve && (ve.txid = Z, ve.view = { status: "pending-deposit", amount: M.toString(), source: "friend", from: I, label: "", expires: 0 }), z(I, ee), _ = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", q(I);
    } catch (le) {
      _ = le.message || "Not sent.";
    } finally {
      b = "", e.changed();
    }
  }
  const ye = (I) => "xtrata.radio.gift.players.v1:" + I, Pe = (I) => {
    try {
      const Q = JSON.parse(e.store.get(ye(I)) || "[]");
      return Array.isArray(Q) ? Q.filter((le) => le && /^[0-9a-f]{16}$/.test(le.id)) : [];
    } catch {
      return [];
    }
  };
  async function Ue(I, Q) {
    var le;
    if (!b) {
      b = "Checking the player…", _ = "", e.changed();
      try {
        const Z = Q.tracks.split(/[\s,]+/).filter(Boolean).map((ct) => Number(ct.replace(/^#/, ""))), ee = (Q.explicit ?? "").split(/[\s,]+/).map((ct) => ct.replace(/^#/, "")).filter(Boolean).map(Number), ve = w0({ title: Q.title.trim(), subtitle: Q.subtitle.trim(), tracks: Z, cover: (le = Q.cover) != null && le.trim() ? Number(Q.cover.trim().replace(/^#/, "")) : null, ...ee.length ? { explicit: ee } : {} });
        b = "Sign in your wallet…", e.changed();
        const Je = { admin: I, hash: w2(ve), issued: e.now() }, Xe = await e.sign(I, zL(Je));
        b = "Making the player…", e.changed();
        const Me = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: ve, request: Je, signature: Xe }) }), Nt = Pe(I).filter((ct) => ct.id !== Me.id);
        Nt.unshift({ id: Me.id, title: Me.title, tracks: Me.tracks }), e.store.set(ye(I), JSON.stringify(Nt.slice(0, 30))), _ = `${Me.existing ? "That player already exists" : "Player made"} ✓ “${Me.title}” · ${Me.tracks} songs. Pick it below for a batch.`;
      } catch (Z) {
        _ = Z.message || "Not made.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const $ = (I, Q) => DL(I || location.origin + "/radio.html", Q), P = (I) => {
    try {
      const Q = JSON.parse(e.store.get(Jm(I)) || "[]");
      return Array.isArray(Q) ? Q.filter((le) => le && /^[0-9a-f]{16}$/.test(le.id) && Array.isArray(le.codes)) : [];
    } catch {
      return [];
    }
  }, ce = (I, Q) => e.store.set(Jm(I), JSON.stringify([...Q.filter((le) => le.codes.length), ...Q.filter((le) => !le.codes.length)].slice(0, 80))), Ie = (I) => !!I.view && I.view.status === "live" && I.view.copies.waiting + I.view.copies.claiming + I.view.copies.refunding === 0, Ne = (I, Q) => e.json(I, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Q) });
  let et = 0;
  async function Xt(I) {
    const Q = P(I);
    for (const Z of Q)
      if (!Ie(Z))
        try {
          Z.view = !Z.view || Z.view.status === "pending-deposit" ? await Ne("/radio/gift/batch/confirm", { id: Z.id, ...Z.txid ? { txid: Z.txid } : {} }) : await e.json("/radio/gift/batch?id=" + Z.id), Z.error = void 0;
        } catch (ee) {
          Z.error = ee.message;
        }
    try {
      const Z = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(I));
      for (const ee of (Z == null ? void 0 : Z.batches) ?? []) {
        const ve = Q.find((Je) => Je.id === ee.id);
        if (ve) {
          ve.error || (ve.view = ee);
          continue;
        }
        Q.push({ id: ee.id, codes: [], count: ee.count, amount: ee.amount, label: ee.label, player: ee.player, depositTo: "", deposit: ee.deposit, memo: ee.memo, at: 0, view: ee });
      }
    } catch {
    }
    const le = /* @__PURE__ */ new Map();
    for (const Z of P(I)) (!le.has(Z.id) || Z.codes.length > le.get(Z.id).codes.length) && le.set(Z.id, Z);
    for (const Z of Q) {
      const ee = le.get(Z.id);
      ee ? le.set(Z.id, { ...ee, view: Z.view ?? ee.view, error: Z.error, txid: ee.txid ?? Z.txid, codes: ee.codes.length >= Z.codes.length ? ee.codes : Z.codes, depositTo: ee.depositTo || Z.depositTo }) : le.set(Z.id, Z);
    }
    ce(I, [...le.values()]), e.changed();
  }
  async function tt(I, Q) {
    const le = P(I).find((Z) => Z.id === Q);
    if (!(!le || !le.depositTo || b)) {
      b = "Approve the payment in your wallet…", _ = "", e.changed();
      try {
        const Z = await e.pay(I, le.depositTo, BigInt(le.deposit), le.memo), ee = P(I), ve = ee.find((Je) => Je.id === Q);
        ve && (ve.txid = Z), ce(I, ee), _ = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", Xt(I);
      } catch (Z) {
        _ = `${/cancel/i.test(Z.message) ? "Payment cancelled." : Z.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", e.changed();
      }
    }
  }
  async function ke(I, Q, le, Z) {
    if (b) return;
    if (!Q.ok) {
      _ = Q.reason, e.changed();
      return;
    }
    b = "Sign in your wallet…", _ = "", e.changed();
    let ee = null;
    try {
      const ve = { creator: I, count: Q.count, amount: Q.amount.toString(), label: le, issued: e.now(), ...Z ? { player: Z } : {} }, Je = await e.sign(I, jN(ve));
      b = "Making your links…", e.changed(), ee = await Ne("/radio/gift/batch", { request: ve, signature: Je });
      const Xe = P(I);
      Xe.unshift({ id: ee.id, codes: ee.codes, count: Q.count, amount: ee.amount, label: le, player: Z ?? null, depositTo: ee.depositTo, deposit: ee.deposit, memo: ee.memo, at: e.now() }), ce(I, Xe);
    } catch (ve) {
      _ = ve.message || "Not made.", b = "", e.changed();
      return;
    }
    b = "", e.changed(), await tt(I, ee.id);
  }
  async function ne(I, Q, le) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", _ = "", e.changed();
      try {
        const Z = { creator: I, batch: Q, days: le, issued: e.now() }, ee = await e.sign(I, qN(Z));
        b = "Extending…", e.changed();
        const ve = await Ne("/radio/gift/batch/extend", { request: Z, signature: ee }), Je = P(I);
        for (const Xe of (ve == null ? void 0 : ve.batches) ?? []) {
          const Me = Je.find((Nt) => Nt.id === Xe.id);
          Me && (Me.view = Xe, Me.error = void 0);
        }
        ce(I, Je), _ = ve != null && ve.extended ? `Extended ✓ ${ve.extended === 1 ? "That batch has" : `${ve.extended} batches have`} ${le} more days.` : "There was nothing live to extend.";
      } catch (Z) {
        _ = /cancel/i.test(Z.message || "") ? "Cancelled. Nothing changed." : Z.message || "Not extended.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const fe = (I) => Math.max(0, Math.ceil((I - e.now()) / 864e5));
  function te(I, Q) {
    const le = Q.filter((ve) => {
      var Je;
      return ((Je = ve.view) == null ? void 0 : Je.status) === "live" && ve.view.copies.waiting > 0;
    });
    if (!le.length) return null;
    const Z = Math.min(...le.map((ve) => ve.view.expires)), ee = Ge("p", "", "ppp-batch-extend");
    ee.append(Ge("span", `${le.length} live ${le.length === 1 ? "batch" : "batches"} · the first runs out in ${fe(Z)} days. Extend ${le.length === 1 ? "it" : "them all"}: `));
    for (const ve of Gm) {
      const Je = Pn(`+${ve} days`, () => void ne(I, "all", ve), "tiny");
      Je.disabled = !!b, ee.append(Je);
    }
    return ee;
  }
  const v = () => F(!!ht.value, Ee.value, Ye.value);
  function F(I, Q, le) {
    const Z = Q === "max" ? RN(I) : Number(Q), ee = D2(Z, I), ve = Number(le);
    return !Number.isInteger(ve) || ve < 1 || ve > Mc ? { ok: !1, reason: `Make 1 to ${Mc} copies at a time.`, album: I, plays: Z, amount: ee, count: ve } : VN(ee) ? { ok: !0, reason: "", album: I, plays: Z, amount: ee, count: ve, bill: zN(ve, ee, I) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: I, plays: Z, amount: ee, count: ve };
  }
  const se = () => {
    var I;
    return ((I = e.batchDays) == null ? void 0 : I.call(e)) ?? XN;
  }, xe = (I = v()) => {
    if (!I.ok) return I.reason;
    const Q = I.bill;
    return `Each copy: ${I.plays.toLocaleString()} paid plays (${Hr(Q.holders)} to song holders, ${Hr(Q.fees)} network fees)${I.album ? `, ${Hr(Q.float)} for the album’s likes` : ""}, ${Hr(Q.reserve)} kept so a listener can return what is left, + ${Hr(Q.sendFee)} to send it = ${Hr(Q.perCopy)} STX. ${I.count} copies = ${Hr(Q.total)} STX, paid now in one payment. Copies nobody claims within ${se()} days come back to you, and you can extend that at any time.`;
  }, be = (I, Q) => Q.codes.map((le) => $(I, le)), H = Ge("input");
  H.type = "range", H.min = String(m2), H.max = String(y0), H.step = "10000", H.value = String(M), H.setAttribute("aria-label", "Gift amount");
  const ie = Ge("p", "", "ppp-gift-amount"), ue = Pn("", () => {
    const I = e.main();
    I && J(I);
  }, "primary"), V = () => {
    ie.textContent = oe(), ue.textContent = `Gift ${Hr(M)} STX`;
  };
  H.oninput = () => {
    M = BigInt(H.value), V();
  };
  const oe = () => `${Hr(M)} STX · about ${Cc(M).toLocaleString()} paid plays · you pay ${Hr(M + Vu)} STX with the network fee`;
  V();
  const he = Ge("input");
  he.maxLength = 60, he.placeholder = "Title, e.g. Proof of Sound", he.setAttribute("aria-label", "Player title");
  const nt = Ge("input");
  nt.maxLength = 80, nt.placeholder = "Artist (optional)", nt.setAttribute("aria-label", "Player subtitle");
  const it = Ge("textarea");
  it.rows = 3, it.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", it.setAttribute("aria-label", "Songs");
  const Ae = Ge("input");
  Ae.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", Ae.setAttribute("aria-label", "Explicit songs");
  const Fe = Ge("input");
  Fe.inputMode = "numeric", Fe.placeholder = "Cover inscription number (optional), shown when the album loads", Fe.setAttribute("aria-label", "Cover inscription");
  const ht = Ge("select");
  ht.setAttribute("aria-label", "Batch album");
  const Ee = Ge("select");
  Ee.setAttribute("aria-label", "Plays per copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...hf])].sort((Q, le) => Q - le)) Ee.append(Tc(`${I.toLocaleString()} plays`, String(I)));
  Ee.append(Tc("Max (1 STX)", "max")), Ee.value = String(hf[0]);
  const Ye = Ge("input");
  Ye.type = "number", Ye.min = "1", Ye.max = String(Mc), Ye.value = "10", Ye.setAttribute("aria-label", "Copies");
  const He = Ge("input");
  He.maxLength = 40, He.placeholder = "Label, e.g. Opera launch", He.setAttribute("aria-label", "Batch label");
  const Tt = Ge("p", "", "ppp-mute"), We = () => {
    Tt.textContent = xe();
  };
  for (const I of [ht, Ee, Ye])
    I.oninput = We, I.onchange = We;
  We();
  let B = null, O = 0;
  async function ae() {
    O = e.now();
    try {
      B = eB(await e.json("/radio/giveaway/players"));
    } catch {
      B = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const de = (I, Q) => {
    var Z;
    if (((Z = Km(P(I), e.now()).next) == null ? void 0 : Z.n) !== Q.n) {
      _ = "That batch is already made. Check again.", e.changed();
      return;
    }
    ke(I, F(!1, String(Q.plays), String(Q.count)), Q.label);
  };
  function Ce(I) {
    var Je;
    const Q = Km(P(I), e.now()), le = v0(), Z = Ge("div", "", "ppp-drop");
    Z.append(
      Ge("p", `The ${le.players.toLocaleString("en-GB")} players (admin) · ${Q.done} of ${le.batches} batches live`, "ppp-cyan"),
      Ge("p", `${le.tiers.map((Xe) => `${Xe.count} ${Vi(Xe.id).name}`).join(", ")}. ${le.batches} batches, ${Hr(le.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ee = Ge("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Xe of Q.steps) {
      const Me = Ge("li"), Nt = Xe.state === "live" ? "✓" : Xe.state === "touched" ? "!" : Xe.state === "todo" ? "○" : "…";
      if (Me.append(Ge("span", `${Nt} ${Xe.step.n}. ${Vi(Xe.step.tier).name} · ${Xe.step.count} × ${Xe.step.plays.toLocaleString("en-GB")} plays · ${Hr(Xe.step.deposit)} STX`, "t"), Ge("span", Xe.detail, Xe.state === "live" ? "ppp-ok" : Xe.state === "touched" ? "ppp-warn" : "ppp-mute")), Xe.state === "todo" && ((Je = Q.next) == null ? void 0 : Je.n) === Xe.step.n) {
        const ct = Pn("Sign and pay", () => de(I, Xe.step), "tiny");
        ct.disabled = !!b, Me.append(ct);
      }
      if (Xe.state === "unpaid" && Xe.batch) {
        const ct = Pn("Pay now", () => void tt(I, Xe.batch.id), "tiny");
        ct.disabled = !!b, Me.append(ct);
      }
      ee.append(Me);
    }
    Z.append(ee);
    for (const Xe of Q.problems) Z.append(Ge("p", Xe, "ppp-warn"));
    Q.ready ? Z.append(
      Ge("p", `All ${le.batches} batches are live: ${Q.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Yr("drop-copy", `Copy the ${Q.codes.length.toLocaleString("en-GB")} links`, () => Q.codes.join(`
`), "tiny", e.changed)
    ) : Z.append(Ge("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - O > 6e4 && ae(), B && Z.append(Ge("p", B.text, B.ok ? "ppp-ok" : "ppp-mute"));
    const ve = Pn("Check again", () => {
      et = e.now(), Xt(I), ae();
    }, "tiny");
    return ve.disabled = !!b, Z.append(ve), Z;
  }
  function at(I, Q, le) {
    const Z = Q.view, ee = Z == null ? void 0 : Z.copies, ve = Q.error ? Q.error : !Z || Z.status === "pending-deposit" ? Q.txid ? "payment confirming…" : "waiting for your payment" : `${ee.claimed} of ${Z.count} claimed${ee.refunding + ee.refunded ? ` · ${ee.refunded} refunded${ee.refunding ? `, ${ee.refunding} on their way` : ""}` : ""}`, Je = Ge("li");
    if (Je.append(Ge("span", `${Q.label || "Batch"} · ${Q.count} × ${Hr(BigInt(Q.amount))} STX`, "t"), Ge("span", ve, "ppp-mute")), !Q.txid && Q.depositTo && (!Z || Z.status === "pending-deposit") && Je.append(Pn("Pay now", () => void tt(I, Q.id), "tiny")), (Z == null ? void 0 : Z.status) === "live" && ee.waiting > 0) {
      Je.append(Ge("span", `${fe(Z.expires)} days left`, "ppp-mute"));
      for (const Xe of Gm) {
        const Me = Pn(`+${Xe}`, () => void ne(I, Q.id, Xe), "tiny");
        Me.title = `Extend this batch by ${Xe} days (a signature, no payment)`, Me.setAttribute("aria-label", `Extend ${Q.label || "this batch"} by ${Xe} days`), Me.disabled = !!b, Je.append(Me);
      }
    }
    if (Q.codes.length && (Z == null ? void 0 : Z.status) === "live") {
      const Xe = be(le, Q);
      Je.append(
        Yr("batch-copy:" + Q.id, "Copy all links", () => Xe.join(`
`), "tiny", e.changed),
        Yr("batch-csv:" + Q.id, "Copy as CSV", () => ["copy,link", ...Xe.map((Me, Nt) => `${Nt + 1},${Me}`)].join(`
`), "tiny", e.changed)
      );
    } else Q.codes.length || Je.append(Ge("span", "links were made on another device", "ppp-mute"));
    return Je;
  }
  const _e = Ge("select");
  _e.setAttribute("aria-label", "Plays in each copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...hf])].sort((Q, le) => Q - le)) _e.append(Tc(`${I.toLocaleString()} plays`, String(I)));
  _e.value = "50";
  const pe = Ge("input");
  pe.type = "number", pe.min = "1", pe.max = String(Mc), pe.value = "10", pe.setAttribute("aria-label", "How many copies");
  const Ve = Ge("input");
  Ve.maxLength = 40, Ve.placeholder = "A note recipients see, e.g. Launch week (optional)", Ve.setAttribute("aria-label", "Note for recipients");
  const je = Ge("p", "", "ppp-mute");
  function It(I, Q, le) {
    const Z = () => F(!0, _e.value, pe.value), ee = () => {
      je.textContent = xe(Z());
    };
    for (const Et of [_e, pe])
      Et.oninput = ee, Et.onchange = ee;
    ee();
    const ve = () => (Ve.value.trim() || Q.title).replace(/[^ -~]/g, "").slice(0, 40), Je = Pn("Sign, pay and make links", () => {
      ke(I, Z(), ve(), Q.id);
    }, "primary");
    Je.disabled = !!b;
    const Xe = (Et, Gt) => {
      const Ft = Ge("label", Et);
      return Ft.append(Gt), Ft;
    }, Me = [
      Ge("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Xe("Plays in each ", _e),
      Xe("Copies ", pe),
      Ve,
      je,
      Je
    ];
    e.now() - et > 3e4 && (et = e.now(), Xt(I));
    const Nt = P(I).filter((Et) => Et.player === Q.id);
    if (Nt.length) {
      const Et = Ge("ul", "", "ppp-gift-list");
      for (const Gt of Nt.slice(0, 10)) Et.append(at(I, Gt, le));
      Me.push(Et);
    }
    const ct = te(I, P(I));
    return ct && Me.push(ct), b && Me.push(Ge("p", b, "ppp-cyan")), _ && Me.push(Ge("p", _, /✓/.test(_) ? "ppp-ok" : "ppp-warn")), Me;
  }
  function on(I) {
    var ee, ve;
    const Q = (ee = I.gate) == null ? void 0 : ee.gifts;
    if (!(Q != null && Q.enabled) || !Q.admin || ["off", "elsewhere", "unsupported"].includes(I.step)) return null;
    const le = e.main(), Z = [Ge("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!le)
      Z.push(Ge("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Pn("Connect Stacks wallet", Ku, "primary"));
    else if (Q.admin) {
      const Je = Ge("div", "", "ppp-gift-admin"), Xe = (Gt, Ft) => {
        const $t = Ge("label", Gt);
        return $t.append(Ft), $t;
      }, Me = Pe(le);
      Je.append(
        Ge("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        he,
        nt,
        it,
        Fe,
        Ae,
        Pn("Sign and make player", () => void Ue(le, { title: he.value, subtitle: nt.value, tracks: it.value, cover: Fe.value, explicit: Ae.value }))
      );
      const Nt = Pn("Sign, pay and make links", () => {
        ke(le, v(), He.value.trim(), ht.value || void 0);
      });
      Nt.disabled = !!b;
      const ct = ht.value;
      ht.replaceChildren(Tc("No album (starter copies)", ""), ...Me.map((Gt) => Tc(`${Gt.title} · ${Gt.tracks} songs`, Gt.id))), Me.some((Gt) => Gt.id === ct) && (ht.value = ct), We(), Je.append(
        Ge("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${se()} days unless you extend`, "ppp-cyan"),
        Xe("Album ", ht),
        Xe("Plays each ", Ee),
        Xe("Copies ", Ye),
        He,
        Tt,
        Nt
      ), e.now() - et > 3e4 && (et = e.now(), Xt(le));
      const Et = P(le);
      if (Et.length) {
        const Gt = Ge("ul", "", "ppp-gift-list");
        for (const $t of Et.slice(0, 20)) Gt.append(at(le, $t, ((ve = I.gate) == null ? void 0 : ve.radioUrl) ?? null));
        Je.append(Gt);
        const Ft = te(le, Et);
        Ft && Je.append(Ft);
      }
      Je.append(Ce(le)), Z.push(Je);
    }
    return b && Z.push(Ge("p", b, "ppp-cyan")), _ && Z.push(Ge("p", _, /✓/.test(_) ? "ppp-ok" : "ppp-warn")), R.replaceChildren(...Z), R;
  }
  return { banner: X, funder: re, renderFold: on, copies: It, liveGift: i, incomingAlbum: a, incomingStarter: u, setAside: f, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: N };
}
const rB = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function oB(e) {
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
const sB = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function iB(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = sB(o);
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
function aB(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Wh = /* @__PURE__ */ new Set(), tl = (e) => (Wh.add(e), () => {
  Wh.delete(e);
}), Yu = () => {
  for (const e of [...Wh])
    try {
      e();
    } catch {
    }
}, Zm = "xtrata:al-thumb:v1:", A0 = "-", Nc = 96, cB = 24 * 1024 * 1024, ir = /* @__PURE__ */ new Map(), Qm = /* @__PURE__ */ new Set(), Jh = [];
let kf = !1, vf;
const nl = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(Zm + e);
    window.localStorage.setItem(Zm + e, t);
  } catch {
  }
  return null;
};
function E0(e) {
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
          r.width = r.height = Nc, s.fillStyle = "#143a40", s.fillRect(0, 0, Nc, Nc), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, Nc, Nc), t(r.toDataURL("image/jpeg", 0.82));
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
async function lB(e) {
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
    let k = 0;
    for (; ; ) {
      const S = r.slice(k).search(/<img\b/i);
      if (S < 0)
        return r = w ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const L = k + S, U = r.indexOf(">", L);
      if (U < 0)
        return r = r.slice(L), null;
      const D = r.slice(L, U + 1), A = D.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const E = D.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (E) return "/inscription/" + E[1];
      k = U + 1;
    }
  }, i = (g = (l = t.body) == null ? void 0 : l.getReader) == null ? void 0 : g.call(l);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: w, value: k } = await i.read();
    if (w) break;
    s += k.byteLength, r += a.decode(k, { stream: !0 });
    const S = o(!1);
    if (S)
      return await i.cancel(), S;
    if (s > cB)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function uB() {
  if (!kf) {
    kf = !0;
    try {
      for (; Jh.length; ) {
        const e = Jh.shift();
        if (!ir.has(e))
          try {
            const t = await lB(e);
            if (t === null) continue;
            if (!t) {
              ir.set(e, ""), nl(e, A0), Yu();
              continue;
            }
            const n = await E0(t);
            ir.set(e, n), n.startsWith("data:image/jpeg") && nl(e, n), Yu();
          } catch {
          }
      }
    } finally {
      kf = !1;
    }
  }
}
function vo(e, t) {
  if (t && !ir.get(e) ? (ir.set(e, t), E0(t).then((r) => {
    r !== t && (ir.set(e, r), r.startsWith("data:image/jpeg") && nl(e, r), Yu());
  })) : t === "" && !ir.has(e) && ir.set(e, ""), ir.has(e)) return ir.get(e);
  const n = nl(e);
  if (n != null) {
    const r = n === A0 ? "" : n;
    return ir.set(e, r), r;
  }
  return Qm.has(e) || (Qm.add(e), Jh.push(e), vf || (vf = setTimeout(() => {
    vf = void 0, uB();
  }, 1200))), "";
}
function Jl(e) {
  if (ir.has(e)) return ir.get(e);
  const t = nl(e);
  if (t == null) return null;
  const n = t === A0 ? "" : t;
  return ir.set(e, n), n;
}
const Af = /* @__PURE__ */ new Map(), Ef = /* @__PURE__ */ new Set();
function Oa(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : Af.has(e) ? Af.get(e) : (Ef.has(e) || (Ef.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    Af.set(e, t), Yu();
  }).catch(() => {
    Ef.delete(e);
  })), "");
}
const _a = 12, dB = 5e3, br = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ma = (e, t, n = "") => {
  const r = br("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function fB(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", u = "recent", d = !1, f = _a;
  const l = br("div", "", "ppp-shelf-box");
  tl(() => e.changed());
  const g = (z) => "xtrata.radio.shelf.pins.v1:" + z, w = (z) => "xtrata.radio.shelf.recent.v1:" + z, k = (z, q) => {
    try {
      return JSON.parse(e.store.get(z) || "null") ?? q;
    } catch {
      return q;
    }
  }, S = (z) => new Set(k(g(z), []).filter((q) => Number.isSafeInteger(q))), L = (z) => {
    const q = k(w(z), {}), J = {};
    for (const [ye, Pe] of Object.entries(q)) Number.isSafeInteger(Number(ye)) && typeof Pe == "number" && (J[Number(ye)] = Pe);
    return J;
  };
  async function U(z) {
    if (!s) {
      s = !0, o = !1;
      try {
        const q = [];
        let J = 0, ye = 0;
        for (let Pe = 0; Pe < dB / 100 + 1; Pe++) {
          const Ue = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(z)}&after=${J}&limit=100`);
          if (q.push(...oB(Ue == null ? void 0 : Ue.shelf)), ye = Number(Ue == null ? void 0 : Ue.total) || q.length, !(Ue != null && Ue.next) || !Number.isSafeInteger(Ue.next)) break;
          J = Ue.next;
        }
        z === t && (n = q, r = ye, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const D = () => {
    i = -1 / 0;
  }, A = br("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    a = A.value, f = _a, e.changed();
  };
  const E = br("select");
  E.setAttribute("aria-label", "Sort albums");
  for (const z of rB) {
    const q = document.createElement("option");
    q.value = z.value, q.textContent = z.label, E.append(q);
  }
  E.onchange = () => {
    u = E.value, f = _a, e.changed();
  };
  const N = Ma("", () => {
    d = !d, f = _a, e.changed();
  }, "tiny"), X = br("div", "", "ppp-shelf-tools");
  X.append(A, E, N);
  const re = br("div"), R = br("div");
  function M(z) {
    const q = z.step === "off" || z.step === "elsewhere" ? void 0 : z.root;
    if (q !== t && (t = q, n = [], r = 0, i = -1 / 0, f = _a), !q || z.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && U(q), !n.length)
      return o ? (R.replaceChildren(br("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Ma("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), l.replaceChildren(R), l) : null;
    const J = S(q), ye = L(q), Pe = iB(n.filter(($) => {
      var P;
      return !((P = e.archived) != null && P.call(e, $.player.id));
    }), { query: a, sort: u, pinnedOnly: d, pins: J, recents: ye });
    A.value !== a && (A.value = a), E.value = u, N.textContent = d ? "★ Pinned only" : "☆ Pinned only", N.setAttribute("aria-pressed", String(d));
    const Ue = [];
    if (z.slot > 0 && Ue.push(Ma("← My player", () => e.open(0), "quiet")), !Pe.length) Ue.push(br("p", "No album matches that.", "ppp-mute"));
    else {
      const $ = br("ul", "", "ppp-shelf-list");
      for (const P of Pe.slice(0, f)) {
        const ce = br("li", "", P.slot === z.slot ? "now" : ""), Ie = J.has(P.slot), Ne = Ma(Ie ? "★" : "☆", () => {
          const F = new Set(J);
          Ie ? F.delete(P.slot) : F.add(P.slot), e.store.set(g(q), JSON.stringify([...F])), e.changed();
        }, "tiny");
        Ne.setAttribute("aria-label", Ie ? `Unpin ${P.player.title}` : `Pin ${P.player.title}`);
        const et = [P.player.subtitle, `${Ur(P.player).length} ${Ur(P.player).length === 1 ? "song" : "songs"}`, P.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Xt = P.slot === z.slot, tt = Ma(Xt ? "Playing" : "Select", () => {
          e.store.set(w(q), JSON.stringify(aB({ ...ye, [P.slot]: e.now() }))), e.open(P.slot);
        }, Xt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        tt.disabled = Xt, tt.setAttribute("aria-label", Xt ? `${P.player.title}, playing now` : `Open ${P.player.title}`);
        const ke = Ur(P.player)[0], ne = P.player.cover ?? (ke == null ? void 0 : ke.id), fe = ne ? vo(String(ne)) : "", te = br("span", "", "ppp-shelf-art");
        if (fe) {
          const F = document.createElement("img");
          F.src = fe, F.alt = "", F.decoding = "async", te.append(F);
        } else te.textContent = "💿";
        const v = br("span", "", "ppp-shelf-txt");
        v.append(br("span", P.player.title, "t"), br("span", et, "ppp-mute")), ce.append(Ne, te, v, tt), $.append(ce);
      }
      Ue.push($), Pe.length > f && Ue.push(Ma(`Show more (${Pe.length - f} left)`, () => {
        f += _a, e.changed();
      }, "quiet"));
    }
    return o && Ue.push(br("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), re.replaceChildren(...Ue), l.firstChild !== X && l.replaceChildren(X, re), l;
  }
  return { render: M, invalidate: D, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const z = L(t), q = [...n].filter((J) => J.player).sort((J, ye) => (z[ye.slot] ?? 0) - (z[J.slot] ?? 0) || ye.slot - J.slot)[0];
    return q ? { slot: q.slot, title: q.player.title } : null;
  }, all: () => n };
}
const ew = "http://www.w3.org/2000/svg", hB = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Wu(e = "", t = !1) {
  const n = document.createElementNS(ew, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of hB) {
    const o = document.createElementNS(ew, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Dt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Zn = (e, t, n, r = !1) => {
  const s = Dt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, R2 = (e) => e.toLocaleString(), tw = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, pB = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function Ju(e, t) {
  const n = Dt("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = Dt("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(Dt("i", "", s < t ? "✓" : String(s + 1)), Dt("span", "", r)), n.append(o);
  }), n;
}
function gB() {
  const e = Dt("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(Dt("span", "tier-disc__mark", "?")), e;
}
const or = {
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
}, yB = (e) => e ? `Disc ${e} is yours` : or.gift.title, mB = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${R2(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", wB = (e) => e ? `${R2(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function nw(e, t = !1) {
  const n = Dt("div", "al-now" + (t ? " al-now--big" : "")), r = Dt("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = Dt("div", "al-now__t");
  s.append(Dt("b", "", e.title || "Playing now"), Dt("span", "", e.artist));
  const o = Dt("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Dt("s"), Dt("s"), Dt("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const bB = (e) => e ? `You got a ${e.name} player` : or.landed.title;
function SB(e, t = !0) {
  const n = Dt("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(Dt("span", "tier-disc__mark", e.mark)), n;
}
function xB(e) {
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
      const o = Dt("header", "al-top"), i = Dt("a", "al-brand");
      i.href = "/radio", i.append(Wu("al-logo"), Dt("span", "", "Xtrata "), Dt("b", "", "Music")), o.append(i);
      const a = Dt("div", "al-body al-body--welcome"), u = Dt("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        u.append(Dt("p", "al-welcome-wait", or.checking));
      else {
        const g = pB(d);
        g >= 0 && u.append(Ju(d === "new" ? tw.fresh : tw.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? u.append(SB(r.tier)) : d === "gift" || d === "arriving" ? u.append(gB()) : d === "new" && u.append(Wu("al-hero-mark"));
        const w = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, k = d === "new" && !!r.installed;
        if (u.append(Dt("h1", "", d === "landed" ? bB(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? yB(r.spot) : k ? or.installedNew.title : or[d].title)), w && d === "arriving" ? u.append(nw(w, !0)) : u.append(Dt("p", "", d === "gift" ? mB(r.plays, r.from, r.mystery) : d === "landed" ? wB(r.plays) : k ? or.installedNew.body : or[d].body)), w && d !== "arriving" && u.append(nw(w)), r.status.length) {
          const S = Dt("div", "al-status");
          S.setAttribute("role", "status"), S.append(...r.status), u.append(S);
        }
        if (r.asking) u.append(Dt("p", "al-hint al-hint--ask", or.asking));
        else if (d === "back" && r.claimNew) {
          const S = or.backClaim;
          u.append(Dt("p", "al-hint", S.body)), r.canStart && r.replaceOld ? u.append(Zn("al-primary", S.replace, r.replaceOld, r.busy), Dt("p", "al-hint", S.replaceHint), Zn("al-link", S.both, r.claimNew, r.busy), Zn("al-link", S.unlock, r.unlock, r.busy)) : r.canStart && u.append(Zn("al-primary", S.primary, r.claimNew, r.busy), Dt("p", "al-hint", S.hint), Zn("al-link", S.unlock, r.unlock, r.busy)), u.append(Zn("al-link", or.back.full, r.full));
        } else if (d === "gift") {
          const S = or.gift;
          if (r.canStart) {
            const L = Zn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? S.play : S.primary, r.start, r.busy);
            u.append(L, Dt("p", "al-hint", S.hint));
          }
          r.canStart ? u.append(Zn("al-link", S.returning, r.returning, r.busy)) : u.append(Zn("al-link", S.full, r.full));
        } else if (d === "new" && r.installed) {
          const S = or.installedNew;
          r.canStart && u.append(Zn("al-primary", S.primary, r.returning, r.busy), Dt("p", "al-hint", S.hint), Zn("al-link", S.fresh, r.start, r.busy)), u.append(Zn("al-link", or.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const S = or[d];
          r.canStart && u.append(Zn("al-primary", S.primary, d === "back" ? r.unlock : r.start, r.busy), Dt("p", "al-hint", S.hint)), r.canStart && u.append(Zn("al-link", S.returning, r.returning, r.busy)), u.append(Zn("al-link", S.full, r.full));
        } else if (d === "landed") {
          if (u.append(Zn("al-primary", (f = r.now) != null && f.playing ? or.landed.playing : or.landed.primary, r.full)), (l = r.albums) != null && l.length && !r.now) {
            u.append(Dt("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const S of r.albums) {
              const L = Zn("al-album", "", S.run);
              if (S.cover) {
                const D = Dt("img", "al-album__art");
                D.src = S.cover, D.alt = "", L.classList.add("al-album--art"), L.append(D);
              }
              const U = Dt("span", "al-album__t");
              U.append(Dt("b", "", S.title), Dt("span", "", S.by)), L.append(U), u.append(L);
            }
          }
        } else d === "empty" && u.append(Zn("al-primary", or.empty.primary, r.restock), Zn("al-link", or.empty.full, r.full));
      }
      a.append(u), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const kB = 20, vB = ["Album", "Passkey", "Listen"], lr = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Hn = {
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
function Te(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const mr = (e, ...t) => Te("button", { type: "button", ...e }, ...t), Zl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Bc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, AB = { music: "My music", device: "This device", gifts: "Albums (admin)" }, EB = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function rw(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function u(b) {
    var W, z, q;
    if (!b || !Number.isSafeInteger(b)) return "";
    const _ = (q = (z = (W = t.radio()) == null ? void 0 : W.getState) == null ? void 0 : z.call(W)) == null ? void 0 : q.albumCover;
    return _ != null && _.url && Number(_.tokenId) === b ? _.url : Oa(b);
  }
  tl(() => M());
  function d(b) {
    var W;
    o = b, b ? a.dataset.sheet = b : delete a.dataset.sheet;
    const _ = document.querySelector(".side");
    if (b && b !== "more") {
      for (const J of EB[b]) {
        const ye = _ == null ? void 0 : _.querySelector(J);
        ye && (ye.open = !0);
      }
      const z = document.getElementById("sheetTitle");
      z && (z.textContent = AB[b]);
      const q = document.getElementById("sheetExtra");
      q && q.replaceChildren(...b === "music" ? [l()] : []), (W = _ == null ? void 0 : _.scrollTo) == null || W.call(_, { top: 0 });
    }
    M();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const l = () => mr(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    Te("span", { class: "al-row-i", html: Hn.radio }),
    Te("span", { class: "al-row-t" }, Te("b", {}, "Xtrata Radio"), Te("small", {}, "Every song on-chain · FM, liked, all")),
    Te("span", { class: "al-row-go", html: Hn.right })
  );
  let g = null, w = !1;
  const k = () => {
    var _;
    const b = t.radio();
    w || !(b != null && b.subscribe) || (w = !0, b.subscribe((W) => {
      g = W, (s == null ? void 0 : s.mode) === "open" && M();
    }), g = ((_ = b.getState) == null ? void 0 : _.call(b)) ?? null);
  };
  r || setInterval(() => {
    var z, q;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const b = (q = (z = t.radio()) == null ? void 0 : z.getPosition) == null ? void 0 : q.call(z), _ = e.querySelector(".al-bar > i"), W = e.querySelectorAll(".al-times span");
    !b || !_ || (_.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", W.length === 2 && (W[0].textContent = Zl(b.current || 0), W[1].textContent = b.duration ? Zl(b.duration) : "–:––"));
  }, 500);
  let S = "", L = null;
  function U(b, _, W = {}) {
    const z = W.song || u(b.cover), J = [z ? Te("img", { src: z, alt: W.song ? "Song artwork" : `${b.title} cover` }) : Te("div", { class: "al-cover-fallback" }, Te("b", {}, b.title), b.subtitle ? Te("span", {}, b.subtitle) : null), W.paused ? Te("span", { class: "al-paused" }, Te("i", { html: Hn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], ye = "al-cover" + (_ ? "" : " al-cover--small") + (W.paused ? " is-paused" : "");
    return W.flip ? (J.push(Te("span", { class: "al-flip", "aria-hidden": "true", html: Hn.flip })), mr({ class: ye + " is-flippable", "aria-label": W.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: W.flip }, ...J)) : Te("div", { class: ye }, ...J);
  }
  function D(b) {
    return b.plays === null || b.plays === void 0 ? Te("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? Te("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : Te("span", { class: "al-chip" + (b.plays <= kB ? " al-chip--low" : "") }, `${Bc(b.plays, "play", "plays")} left`);
  }
  function A(b) {
    const _ = b.player, W = _.tracks.filter((q) => !q.hidden), z = [];
    return b.step !== void 0 && z.push(Ju(vB, b.step)), b.mode === "arrive" && b.from && z.push(Te("p", { class: "al-from" }, Te("span", { html: Hn.gift }), Te("span", {}, Te("b", {}, b.from), " sent you an album"))), z.push(U(_, !0)), z.push(Te(
      "div",
      { class: "al-intro" },
      Te("h1", {}, _.title),
      _.subtitle ? Te("p", { class: "al-artist" }, _.subtitle) : null,
      W.length ? Te("p", { class: "al-songline" }, W.map((q) => q.title || `#${q.id}`).join(" · ")) : null,
      Te("span", { class: "al-chip" }, [Bc(W.length, "song", "songs"), b.offered ? Bc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && z.push(Te("div", { class: "al-status", role: "status" }, ...b.status)), z.push(Te("div", { class: "al-grow" })), b.asking ? z.push(Te("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && z.push(mr({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, Te("span", { html: Hn.playSmall }), b.primary.label)), b.hint && !b.asking && z.push(Te("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && z.push(mr({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), z;
  }
  function E(b, _) {
    const { songs: W, current: z, started: q, own: J, out: ye, waiting: Pe } = _, Ue = b.player, $ = t.radio(), P = [];
    P.push(Te("div", { class: "al-listhead" }, Te("span", {}, Te("b", {}, Ue.title), ` · ${Bc(W.length, "song", "songs")}`), D(b)));
    const ce = u(Ue.cover), Ie = "album:" + Ue.cover;
    ce && !ir.has(Ie) && (ir.set(Ie, ce), E0(ce).then((et) => {
      et !== ce && (ir.set(Ie, et), M());
    }));
    const Ne = ce ? ir.get(Ie) || ce : "";
    return P.push(Te("ol", { class: "al-tracks" }, ...W.map((et, Xt) => {
      const tt = String(et.id) === z, ke = vo(String(et.id), tt && q ? J : void 0);
      return Te("li", {}, mr(
        { class: "al-track" + (tt ? " is-on" : ""), "aria-label": `Play ${et.title || "#" + et.id}`, "aria-current": tt ? "true" : void 0, disabled: ye || Pe, onClick: () => {
          var ne;
          return (ne = $ == null ? void 0 : $.playToken) == null ? void 0 : ne.call($, et.id);
        } },
        Te(
          "span",
          { class: "al-th" + (ke ? "" : " is-blank") },
          ke ? Te("img", { src: ke, alt: "", decoding: "async" }) : Ne ? Te("img", { src: Ne, alt: "", decoding: "async" }) : null,
          ke ? null : Te("span", { class: "al-n" }, String(Xt + 1)),
          tt ? Te("span", { class: "al-eq", html: Hn.eq }) : null
        ),
        Te("span", { class: "al-tt" }, et.title || `#${et.id}`, et.explicit ? Te("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), P;
  }
  function N(b) {
    var ke;
    const _ = b.player, W = _.tracks.filter((ne) => !ne.hidden), z = t.radio(), q = g == null ? void 0 : g.nowPlaying, J = q && _.tracks.some((ne) => String(ne.id) === String(q.tokenId)) ? String(q.tokenId) : null, ye = J ? _.tracks.find((ne) => String(ne.id) === J) : null, Pe = b.plays === 0 && !b.playsComing, Ue = !!b.playsComing && !b.plays, $ = !!(g != null && g.playing) && !!J, P = g == null ? void 0 : g.heart, ce = J ? (ke = z == null ? void 0 : z.getPosition) == null ? void 0 : ke.call(z) : null;
    J && ($ || ((ce == null ? void 0 : ce.current) ?? 0) > 0.5) && (S = _.id);
    const Ie = !!J && S === _.id;
    L && L !== J && (L = null);
    const Ne = Ie ? String((q == null ? void 0 : q.cover) || "") : "", et = !!Ne && L === J, tt = [U(_, !Pe, { song: et ? "" : Ne, paused: Ie && !$, flip: Ne ? () => {
      L = L === J ? null : J, M();
    } : void 0, flipped: et })];
    if (tt.push(Te(
      "div",
      { class: "al-now" },
      Te(
        "div",
        { class: "al-now-t" },
        Te("div", { class: "al-song" }, ye ? ye.title || (q == null ? void 0 : q.title) || `#${ye.id}` : _.title),
        Te("div", { class: "al-artist" }, ye ? ye.artist || (q == null ? void 0 : q.artist) || _.subtitle : _.subtitle || "Press play")
      ),
      J ? mr({ class: "al-icon" + (P != null && P.liked ? " is-on" : ""), "aria-label": P != null && P.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(P != null && P.liked)), disabled: !!(P != null && P.pending) || !!(P != null && P.locked) || Ue, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.toggleLike) == null ? void 0 : ne.call(z);
      }, html: P != null && P.liked ? Hn.heartOn : Hn.heart }) : null
    )), Pe)
      tt.push(Te(
        "div",
        { class: "al-out" },
        Te("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        Te("p", { class: "al-out-t" }, "You've played this album out"),
        Te("p", { class: "al-out-s" }, "Add plays to keep listening."),
        X(b, !0)
      ));
    else {
      const ne = ce != null && ce.duration ? Math.min(100, ce.current / ce.duration * 100) : 0;
      tt.push(Te(
        "div",
        { class: "al-prog" },
        Te("div", { class: "al-bar" }, Te("i", { style: `width: ${ne}%` })),
        Te("div", { class: "al-times" }, Te("span", {}, Zl((ce == null ? void 0 : ce.current) || 0)), Te("span", {}, ce != null && ce.duration ? Zl(ce.duration) : "–:––"))
      ));
    }
    return tt.push(Te(
      "div",
      { class: "al-ctl" + (Pe || Ue ? " is-off" : "") },
      mr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Pe || Ue, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.prev) == null ? void 0 : ne.call(z);
      }, html: Hn.prev }),
      mr({ class: "al-play", "aria-label": $ ? "Pause" : "Play", disabled: Pe || Ue, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.playPause) == null ? void 0 : ne.call(z);
      }, html: $ ? Hn.pause : Hn.play }),
      mr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Pe || Ue, onClick: () => {
        var ne;
        return (ne = z == null ? void 0 : z.next) == null ? void 0 : ne.call(z);
      }, html: Hn.next })
    )), b.status.length && tt.push(Te("div", { class: "al-status", role: "status" }, ...b.status)), tt.push(...E(b, { songs: W, current: J, started: Ie, own: Ne, out: Pe, waiting: Ue })), tt.push(Te("div", { class: "al-grow" })), tt.push(mr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      Te("span", {}, "More ", Te("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      Te("span", { html: Hn.down })
    )), tt;
  }
  function X(b, _) {
    const W = Te("div", { class: "al-topups" + (_ ? " al-topups--primary" : "") }), z = _ ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const q of z) {
      const J = b.myPlays !== void 0 && b.myPlays >= q && !b.playsComing && !b.busy;
      W.append(mr({ class: "al-topup", disabled: !J, onClick: () => t.topUp(q) }, _ ? `Add ${q.toLocaleString()} plays` : `+${q.toLocaleString()}`));
    }
    return _ && W.append(mr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), W;
  }
  function re(b) {
    const _ = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), W = Te(
      "div",
      { class: "al-card" },
      Te("div", { class: "al-card-h" }, Te("b", {}, `Add plays to ${b.player.title}`), Te("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      X(b, !1),
      Te("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : _ ? `Moved from My player · ${Bc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !_ && !b.playsComing && b.myPlays !== void 0 ? mr({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), z = (J, ye, Pe, Ue) => mr(
      { class: "al-row", onClick: Ue },
      Te("span", { class: "al-row-i", html: J }),
      Te("span", { class: "al-row-t" }, Te("b", {}, ye), Te("small", {}, Pe)),
      Te("span", { class: "al-row-go", html: Hn.right })
    ), q = Te(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      z(Hn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, M();
      }),
      i ? Te("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return Te(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      Te("div", { class: "al-sheet-h" }, Te("b", {}, "More"), mr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Hn.close })),
      b.mode === "open" ? W : null,
      Te(
        "div",
        { class: "al-rows" },
        z(Hn.grid, "My music", "Your albums and the radio", () => d("music")),
        z(Hn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        b.canMake ? z(Hn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        z(Hn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        q
      )
    );
  }
  function R(b) {
    var Pe, Ue;
    const _ = b.player, W = g == null ? void 0 : g.nowPlaying, z = W && _.tracks.some(($) => String($.id) === String(W.tokenId)) ? String(W.tokenId) : null, q = !!(g != null && g.playing) && !!z, J = z ? (Ue = (Pe = t.radio()) == null ? void 0 : Pe.getPosition) == null ? void 0 : Ue.call(Pe) : null;
    z && (q || ((J == null ? void 0 : J.current) ?? 0) > 0.5) && (S = _.id);
    const ye = !!z && S === _.id;
    return E(b, {
      songs: _.tracks.filter(($) => !$.hidden),
      current: z,
      started: ye,
      own: ye ? String((W == null ? void 0 : W.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function M() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      k(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...R(b));
      return;
    }
    if (!b) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    k(), e.hidden = !1;
    const _ = Te(
      "header",
      { class: "al-top" },
      Te("a", { class: "al-brand", href: "/radio" }, Wu("al-logo"), "Xtrata ", Te("b", {}, "Music")),
      b.mode === "open" ? mr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Hn.grid }) : null
    ), W = Te("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? N(b) : A(b));
    e.replaceChildren(_, W, ...o === "more" ? [Te("div", { class: "al-scrim", onClick: () => d("") }), re(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, M();
        return;
      }
      const _ = !!s;
      s = b, !b && (_ || o) && (o = "", delete a.dataset.sheet), b ? a.dataset.view = "album" : delete a.dataset.view, b != null && b.asking ? a.dataset.asking = "1" : delete a.dataset.asking, M();
    },
    sheet: () => o,
    setSheet: d
  };
}
const $B = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", IB = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${$B}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, CB = (e) => IB("source|audio", e), LB = 48 * 1024 * 1024;
function TB(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function NB(e) {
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
    var A, E, N;
    const w = "/inscription/" + f, k = await t(w, { signal: l }), S = (k.headers.get("content-type") || "").toLowerCase();
    if (!k.ok)
      throw await ((A = k.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (S.startsWith("audio/"))
      return await ((E = k.body) == null ? void 0 : E.cancel()), w;
    if (!S.includes("text/html"))
      throw await ((N = k.body) == null ? void 0 : N.cancel()), new Error("not a song");
    const L = await k.text();
    if (L.length > LB) throw new Error("too large");
    const U = L.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (U) return TB(U[1].replace(/&amp;/g, "&"));
    const D = g === 0 ? CB(L) : null;
    if (D) return u(Number(D), l, 1);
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
          const k = n.id;
          a(), i({ id: k, state: "error" });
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
const BB = ["Earned", "Claim", "Yours"], _B = ["Connect", "Link", "Name"], ln = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, rr = (e, t, n, r = !1) => {
  const s = ln("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, ow = (e, t, n, r = !1) => {
  const s = rr("al-album", "", n, r), o = ln("span", "al-album__t");
  return o.append(ln("b", "", e), ln("span", "", t)), s.append(o), s;
}, MB = (e) => `No. ${String(e).padStart(4, "0")}`, PB = (e) => e.main ? e.linked ? 2 : 1 : 0;
function HB(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = ln("div", "aw-art");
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
      const u = ln("header", "al-top"), d = ln("a", "al-brand");
      d.href = "/radio", d.append(Wu("al-logo"), ln("span", "", "Xtrata "), ln("b", "", "Music")), u.append(d);
      const f = ln("div", "al-welcome"), l = i.screen, g = i.tier.name, w = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(l === "have" ? Ju(_B, PB(i)) : Ju(BB, l === "making" ? 2 : l === "yours" ? 3 : 1)), l === "making") {
        const D = ln("div", "tier-disc tier-disc--mid");
        D.dataset.tier = i.tier.id, D.append(ln("span", "tier-disc__mark", i.tier.mark)), f.append(D);
      } else if (l !== "have" && l !== "get") {
        const D = o(i);
        D.classList.toggle("aw-art--small", l === "name"), f.append(D);
      }
      const k = l === "ready" ? `Your ${g} record is ready` : l === "name" ? "Put your name on it?" : l === "have" ? "Use the name in your wallet" : l === "get" ? "Get a .btc name" : l === "making" ? "Making your record" : "It’s yours";
      f.append(ln("h1", "", k));
      const S = (D, A = "") => f.append(ln("p", A, D)), L = [];
      if (l === "ready")
        S(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), L.push(rr("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), ln("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), rr("al-link", "Later", i.later));
      else if (l === "name")
        w ? (S(`Your record will carry ${w} beside your player’s address.`), L.push(rr("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy), rr("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (S("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), L.push(
          ow("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          ow("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          rr("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (S("Could not check for a .btc name just now.", "ppp-warn"), L.push(rr("al-primary", "Check again", i.refresh, i.busy), rr("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), L.push(ln("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), L.push(rr("al-link", "Later", i.later));
      else if (l === "have")
        i.main ? !i.linked && i.canLink ? (S(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), L.push(rr("al-primary", "Link my player", i.link, i.busy))) : i.linked ? w ? (S(`Found it: ${w}. It goes on your plaque beside your player’s address.`), L.push(rr("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy))) : (S(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), L.push(rr("al-primary", "Check again", i.refresh, i.busy))) : (S(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), L.push(rr("al-primary", "Show me how", () => i.go("get"), i.busy))) : (S("Connect the Leather or Xverse wallet that holds your .btc name."), L.push(rr("al-primary", "Connect my wallet", i.connect, i.busy))), L.push(rr("al-link", "Back", () => i.go("name")));
      else if (l === "get") {
        const D = ln("ol", "aw-steps"), A = ln("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const E = ln("a", "", "Open BNS One ↗");
        E.href = "https://bns.one", E.target = "_blank", E.rel = "noopener", A.append(E);
        const N = ln("li");
        N.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", ln("span", "ppp-addr-full", i.player), i.copyAddress());
        const X = ln("li", "", "Check again, and your name shows on the preview before you claim.");
        D.append(A, N, X), f.append(D), L.push(rr("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), rr("al-link", "Back", () => i.go("name")));
      } else if (l === "making") {
        if (S("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const D = ln("p", "al-hint"), A = ln("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", D.append(A), f.append(D);
        }
      } else if (S(`${g} record ${MB(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), L.push(rr("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const D = ln("a", "al-link", "Open it full screen ↗");
        D.href = `/i/${i.inscription}`, D.target = "_blank", D.rel = "noopener", L.push(D);
      }
      if (i.status.length) {
        const D = ln("div", "al-status");
        D.setAttribute("role", "status"), D.append(...i.status), f.append(D);
      }
      i.asking ? f.append(ln("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...L);
      const U = ln("div", "al-body al-body--welcome");
      U.append(f), e.hidden = !1, e.replaceChildren(u, U);
    }
  };
}
const $f = (e) => {
  var t;
  return ((t = e.compilation) == null ? void 0 : t.primary) ?? e.artist;
}, Re = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, In = (e, t, n = "") => {
  const r = Re("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ql = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), sw = (e) => {
  const t = Ur(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function eu(e, t, n = "", r = "") {
  const s = Re("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(Re("span", t)), s;
}
const If = (e) => !!e && yu(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function OB(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const B = new URLSearchParams(location.search).get("release");
      return yu(B) ? B : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const u = (B) => "xtrata.radio.releases.shelf.v1:" + B;
  let d = null;
  const f = (B) => "xtrata.radio.rack.archived.v1:" + B;
  let l = null;
  const g = (B, O, ae) => {
    const de = Array.isArray(O) ? O.filter(yu) : [];
    l = { for: B, ids: new Set(de) }, ae && e.store.set(f(B), de.length ? JSON.stringify(de) : null);
  }, w = () => {
    const B = e.player().address;
    if (!B) return /* @__PURE__ */ new Set();
    if ((l == null ? void 0 : l.for) !== B)
      try {
        g(B, JSON.parse(e.store.get(f(B)) || "[]"), !1);
      } catch {
        g(B, [], !1);
      }
    return l.ids;
  };
  let k = !1, S = -1 / 0;
  const L = (B, O, ae) => {
    const de = Array.isArray(O) ? O.filter(If).map((Ce) => ({ ...Ce, hidden: !!Ce.hidden })) : [];
    d = { for: B, albums: de, fresh: ae }, ae && e.store.set(u(B), JSON.stringify(de));
  }, U = (B) => {
    try {
      L(B, JSON.parse(e.store.get(u(B)) || "[]"), !1);
    } catch {
      L(B, [], !1);
    }
  }, D = () => {
    const B = e.player().address;
    return B && (d == null ? void 0 : d.for) === B ? d.albums : [];
  };
  async function A(B, O = "", ae) {
    const de = e.player();
    if (!de.address || !de.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (k) return !1;
    k = !0, o = "", e.changed();
    try {
      const Ce = await e.signShelf(B, O), at = await e.json("/radio/release/shelf", Ql(ae ? { ...Ce, fund: ae } : Ce));
      return L(de.address, at == null ? void 0 : at.albums, !0), Array.isArray(at == null ? void 0 : at.archived) && g(de.address, at.archived, !0), N(at == null ? void 0 : at.pay) ? re(de.address, at.pay) : B === "add" && re(de.address, null, O), !0;
    } catch (Ce) {
      return B !== "list" && (o = Ce.message || "That did not work. Try again."), !1;
    } finally {
      k = !1, e.changed();
    }
  }
  const E = (B) => "xtrata.radio.releases.orders.v1:" + B, N = (B) => !!B && /^[0-9a-f]{16}$/.test(B.order) && yu(B.release) && typeof B.to == "string" && /^\d{1,12}$/.test(B.amount) && typeof B.memo == "string", X = (B) => {
    if (!B) return {};
    try {
      const O = JSON.parse(e.store.get(E(B)) || "{}");
      return O && typeof O == "object" ? Object.fromEntries(Object.entries(O).filter(([, ae]) => N(ae))) : {};
    } catch {
      return {};
    }
  };
  function re(B, O, ae = (O == null ? void 0 : O.release) ?? "") {
    var Ce;
    const de = X(B);
    O ? de[O.release] = { ...((Ce = de[O.release]) == null ? void 0 : Ce.order) === O.order ? de[O.release] : {}, ...O } : delete de[ae], e.store.set(E(B), Object.keys(de).length ? JSON.stringify(de) : null);
  }
  const R = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map();
  async function b(B, O, ae = !1) {
    var de, Ce, at;
    if (!R.has(O.order)) {
      R.add(O.order), M.set(O.order, e.now()), ae && (o = "", e.changed());
      try {
        const _e = await e.json("/radio/release/paid", Ql({ order: O.order, ...O.txid ? { txid: O.txid } : {} }));
        (_e == null ? void 0 : _e.status) === "paid" ? (re(B, null, O.release), (O.split || (de = O.shares) != null && de.plays && O.shares.plays !== "0") && ((Ce = e.albumArrived) == null || Ce.call(e)), ((at = a == null ? void 0 : a.view) == null ? void 0 : at.id) === O.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", R.delete(O.order), (d == null ? void 0 : d.for) === B && (d.fresh = !1), e.player().unlocked && await A("list")) : (N(_e) && re(B, { ...O, ..._e }), ae && (_e == null ? void 0 : _e.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (_e) {
        /did not go through|does not pay this order/.test(_e.message || "") && re(B, { ...O, txid: void 0, status: "pending" }), (ae || O.txid) && (o = _e.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        R.delete(O.order), e.changed();
      }
    }
  }
  async function _(B, O, ae) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if ((ae.split || ae.shares) && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const de = ae.split || ae.shares ? await e.paySplit(B, ae) : await e.pay(B, ae.to, BigInt(ae.amount), ae.memo), Ce = { ...ae, txid: de || void 0, status: "confirming" };
        re(O, Ce), s = "", b(O, Ce);
      } catch (de) {
        o = /cancel/i.test(de.message || "") ? "Payment cancelled. Nothing was sent." : de.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function W(B, O, ae) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const de = await e.playerPay.pay(O, ae), Ce = { ...O, txid: de || void 0, status: "confirming" };
        re(B, Ce), s = "", b(B, Ce);
      } catch (de) {
        o = /cancel/i.test(de.message || "") ? "Payment cancelled. Nothing was paid." : de.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function z(B) {
    const O = e.player();
    if (ye(B) > 0n) {
      if (!await Pe(B) || !O.address) return;
    } else if (!await A("add", B.id) || !O.address) return;
    const ae = X(O.address)[B.id];
    ae && await W(O.address, ae, B.title);
  }
  const q = (B, O) => {
    const ae = e.playerPay;
    if (!(ae != null && ae.can())) return null;
    const de = ae.balance(), Ce = B + ae.fee(O);
    return de === void 0 ? { ok: !0 } : de >= Ce ? { ok: !0 } : { ok: !1, has: de, needs: Ce };
  };
  async function J(B) {
    const O = e.player();
    if (ye(B) > 0n) {
      if (!await Pe(B) || !O.address) return;
    } else if (!await A("add", B.id) || !O.address) return;
    const ae = X(O.address)[B.id], de = e.main();
    ae && de && await _(de, O.address, ae);
  }
  const ye = (B) => {
    var ae, de;
    const O = (de = (ae = B.edition) == null ? void 0 : ae.terms) == null ? void 0 : de.plays;
    return O && /^\d{1,12}$/.test(O) ? BigInt(O) : 0n;
  };
  async function Pe(B) {
    const O = e.player();
    if (!O.address || !e.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", e.changed(), !1;
    let ae;
    try {
      ae = await e.album.next(O.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    }
    if (!Number.isSafeInteger(ae) || ae < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    for (let de = 0; de < 5; de++, ae++) {
      let Ce;
      try {
        Ce = await e.album.bind(ae);
      } catch (at) {
        return o = at.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await A("add", B.id, Ce)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Ue() {
    if (r || (r = !0, e.json("/radio/release/config").then((O) => {
      t = (O == null ? void 0 : O.enabled) === !0, n = { copies: t && (O == null ? void 0 : O.copies) === !0, sales: t && (O == null ? void 0 : O.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const O = a;
      O.error = "", e.json("/radio/release/view?id=" + O.id).then(
        (ae) => {
          If(ae) ? (O.view = ae, delete O.error) : O.error = "This release could not be read.";
        },
        (ae) => {
          O.error = ae.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const B = e.player();
    if (B.address) {
      (d == null ? void 0 : d.for) !== B.address && U(B.address), B.unlocked && !(d != null && d.fresh) && !k && e.now() - S > 6e4 && (S = e.now(), A("list"));
      for (const O of Object.values(X(B.address)))
        if ((O.txid || O.status === "confirming") && !R.has(O.order) && e.now() - (M.get(O.order) ?? -1 / 0) > 2e4) {
          const ae = B.address;
          b(ae, O).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const $ = () => t ? D().filter((B) => !B.hidden) : [];
  function P(B, O) {
    const ae = Re("ol", "", "ppp-rel-songs");
    return B.forEach((de, Ce) => {
      const at = Re("li");
      at.append(eu(e.art.song(de.id, !0) || "", String(Ce + 1), O), Re("span", de.title)), ae.append(at);
    }), ae;
  }
  function ce() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [Re("p", `♫ ${a.error}`, "ppp-warn")] : [Re("p", "♫ Opening this release…", "ppp-mute")];
    const B = a.view, O = Re("div", "", "ppp-release-in"), ae = Re("p", "", "ppp-release-in__h"), de = BigInt(/^\d{1,12}$/.test(B.price ?? "") ? B.price : "0");
    ae.append(Re("b", B.title), Re("span", `${B.subtitle || e.who($f(B))} · ${sw(B)}${de > 0n ? ` · ${Xr(de)} STX` : ""}`));
    const Ce = Ur(B), at = e.art.cover(B.cover) || (B.cover ? "" : Ce[0] && e.art.song(Ce[0].id, !0) || ""), _e = Re("div", "", "ppp-rel-top");
    _e.append(eu(at, "💿", "", "is-cover"), ae), O.append(_e, P(Ce.map((je) => ({ id: je.id, title: je.title || `#${je.id}` })), e.art.cover(B.cover))), O.append(Re("p", `${B.compilation ? `Made by ${e.who($f(B))} from their own collection` : `Released by ${e.who(B.artist)}`}. ${B.added === 1 ? "1 player has" : `${B.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: pe, row: Ve } = Ie(B, "above");
    return O.append(...pe), Ve.append(In("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), O.append(Ve), s && O.append(Re("p", s, "ppp-cyan")), o && O.append(Re("p", o, "ppp-warn")), [O];
  }
  function Ie(B, O) {
    var pe, Ve, je, It, on, dn, I, Q, le, Z;
    const ae = { lines: [], append(...ee) {
      this.lines.push(...ee);
    } }, de = BigInt(/^\d{1,12}$/.test(B.price ?? "") ? B.price : "0"), Ce = e.player(), at = D().find((ee) => ee.id === B.id), _e = Re("div", "", "ppp-award__row");
    if (at)
      ae.append(Re("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), _e.append(In("Play it", () => e.open(B), "primary"));
    else if (!Ce.address)
      ae.append(Re("p", `Make your player first (${O}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), O !== "above" && _e.append(In("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!Ce.unlocked)
      ae.append(Re("p", "Unlock your player to add this album to it.", "ppp-mute")), O !== "above" && _e.append(In("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (de > 0n) {
      const ee = X(Ce.address)[B.id], ve = e.main(), Je = `${Xr((ee == null ? void 0 : ee.amount) ?? de)} STX`;
      if (ee != null && ee.txid || (ee == null ? void 0 : ee.status) === "confirming") {
        ae.append(Re("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Xe = In("Check now", () => void b(Ce.address, ee, !0));
        Xe.disabled = R.has(ee.order), _e.append(Xe);
      } else {
        const Xe = ye(B);
        if (((Ve = (pe = B.edition) == null ? void 0 : pe.content) == null ? void 0 : Ve.payout) === "per-song") {
          const Nt = BigInt((ee == null ? void 0 : ee.amount) ?? de);
          ae.append(Re("p", `This album costs ${Je}, paid in one go${Xe > 0n ? `: ${Xr(Xe)} STX goes into a new album wallet in your player, as about ${(((It = (je = B.edition) == null ? void 0 : je.terms) == null ? void 0 : It.playsApprox) ?? 0).toLocaleString()} plays of this album, and the rest` : ", and it"} is split equally by song between the wallets that hold its songs (${Xr(Nt - Xe)} STX). Xtrata takes nothing and never holds the money.`, "ppp-mute"));
        } else if (Xe > 0n) {
          const Nt = BigInt((ee == null ? void 0 : ee.amount) ?? de);
          ae.append(Re("p", `This album costs ${Je}, paid in one go: ${Xr(Nt - Xe)} STX goes straight to ${e.who(B.artist)}, and ${Xr(Xe)} STX goes into a new album wallet in your player, as about ${(((dn = (on = B.edition) == null ? void 0 : on.terms) == null ? void 0 : dn.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else ae.append(Re("p", `This album costs ${Je}. You pay ${e.who(B.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const Me = q(BigInt((ee == null ? void 0 : ee.amount) ?? de), ee ?? (Xe > 0n || ((Q = (I = B.edition) == null ? void 0 : I.content) == null ? void 0 : Q.payout) === "per-song"));
        if (Me && !Me.ok && ae.append(Re("p", `Your player has ${Xr(Me.has)} STX: not enough for ${Je} and the network fee (${Xr(Me.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !ee) ae.append(Re("p", "Buying is paused right now.", "ppp-warn"));
        else if (ee) {
          if (Me != null && Me.ok) {
            const ct = In(`Pay ${Je} from my player`, () => void W(Ce.address, ee, B.title), "primary");
            ct.disabled = !!s, _e.append(ct);
          }
          if (ve) {
            const ct = In(`Pay ${Je} from my wallet`, () => void _(ve, Ce.address, ee), Me != null && Me.ok ? "" : "primary");
            ct.disabled = !!s, _e.append(ct);
          } else if (ee.split || ee.shares) {
            const ct = ee.shares ? "every song holder" : "the artist";
            ae.append(Re("p", Me != null && Me.ok ? `Or connect a Stacks wallet (Xverse or Leather): one approval pays ${ct}${ee.split || (le = ee.shares) != null && le.plays ? " and your album wallet" : ""} together.` : `Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays ${ct}${ee.split || (Z = ee.shares) != null && Z.plays ? " and your album wallet" : ""} together.`, "ppp-mute")), _e.append(In("Connect Stacks wallet", Ku, Me != null && Me.ok ? "" : "primary"));
          } else
            ae.append(Re("p", Me != null && Me.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), _e.append(In("Connect Stacks wallet", Ku, Me != null && Me.ok ? "" : "primary"));
          if (!ee.split && !ee.shares) {
            const ct = Re("div", "", "ppp-rel-pay"), Et = (Gt, Ft, $t) => {
              const mn = Re("p");
              return mn.append(Re("span", Gt), Re("code", Ft), Yr(`order-${$t}:${ee.order}`, "Copy", () => Ft, "tiny", e.changed)), mn;
            };
            ct.append(Et("Send", Xr(ee.amount) + " STX", "amount"), Et("To", ee.to, "to"), Et("Memo", ee.memo, "memo")), ae.append(ct, Re("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const Nt = In("I have paid: check", () => void b(Ce.address, ee, !0));
          Nt.disabled = R.has(ee.order), _e.append(Nt);
        } else {
          if (Me != null && Me.ok) {
            const ct = In(`Buy · ${Je} from my player`, () => void z(B), "primary");
            ct.disabled = k || !!s, _e.append(ct);
          }
          const Nt = In(Me != null && Me.ok ? "Pay from a Stacks wallet" : `Buy · ${Je}`, () => void J(B), Me != null && Me.ok ? "" : "primary");
          Nt.disabled = k || !!s, _e.append(Nt);
        }
      }
    } else {
      ae.append(Re("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const ee = In("Add to my player", () => {
        A("add", B.id).then((ve) => {
          var Je;
          ve && ((Je = a == null ? void 0 : a.view) == null ? void 0 : Je.id) === B.id && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      ee.disabled = k, _e.append(ee);
    }
    return { lines: ae.lines, row: _e };
  }
  function Ne(B) {
    if (!t) return [Re("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: O, row: ae } = Ie(B, "under You");
    return [...O, ...ae.childElementCount ? [ae] : [], ...s ? [Re("p", s, "ppp-cyan")] : [], ...o ? [Re("p", o, "ppp-warn")] : []];
  }
  const et = () => {
    var B;
    return `${s}|${o}|${k}|${(B = e.playerPay) != null && B.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(X(e.player().address))}|${D().map((O) => O.id + ":" + (O.copy ?? "")).join(",")}`;
  }, Xt = (B) => {
    const O = D().find((ae) => ae.id === B);
    return O ? O.copy ?? null : void 0;
  };
  let tt = !1;
  function ke() {
    const B = t ? D() : [];
    if (!B.length) return null;
    const O = Re("details", "", "ppp-release-manage");
    O.open = tt, O.ontoggle = () => {
      tt = O.open;
    };
    const ae = B.filter((Ce) => Ce.hidden).length;
    O.append(Re("summary", `Albums I added (${B.length}${ae ? `, ${ae} hidden` : ""})`));
    const de = e.player().unlocked;
    de || O.append(Re("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const Ce of B) {
      const at = Re("div", "", "ppp-release-row" + (Ce.hidden ? " is-hidden" : "")), _e = Re("span", "", "ppp-release-row__t");
      _e.append(Re("b", Ce.title), Re("span", `${Ce.subtitle || e.who($f(Ce))}${Ce.hidden ? " · hidden" : ""}`));
      const pe = In(Ce.hidden ? "Show" : "Hide", () => void A(Ce.hidden ? "show" : "hide", Ce.id), "tiny"), Ve = In("Remove", () => void A("remove", Ce.id), "tiny");
      pe.disabled = Ve.disabled = !de || k, at.append(_e, pe, Ve), O.append(at);
    }
    return O.append(Re("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && O.append(Re("p", o, "ppp-warn")), O;
  }
  let ne = null, fe = [], te = null;
  const v = Re("input");
  v.maxLength = 60, v.placeholder = "Title of the single, EP or album", v.setAttribute("aria-label", "Release title");
  const F = Re("input");
  F.maxLength = 80, F.placeholder = "Artist name shown under the title", F.setAttribute("aria-label", "Artist name");
  const se = Re("input");
  se.inputMode = "numeric", se.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", se.setAttribute("aria-label", "Cover inscription number");
  const xe = Re("input");
  xe.inputMode = "decimal", xe.placeholder = "Price in STX, e.g. 2 (0 makes it free)", xe.setAttribute("aria-label", "Price in STX");
  let be = null;
  const H = (B, O, ae = "") => {
    be = (be == null ? void 0 : be.id) === B && be.what === O ? null : { id: B, what: O }, (be == null ? void 0 : be.what) === "price" && (xe.value = ae), o = "", e.changed();
  };
  async function ie(B, O) {
    if (s) return;
    const ae = ZL(xe.value);
    if (ae === null || !KL(ae)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const de = { artist: B, release: O.id, price: ae.toString(), issued: e.now() }, Ce = await e.sign(B, YL(de));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Ql({ request: de, signature: Ce })), o = ae > 0n ? `Price set ✓ “${O.title}” now costs ${Xr(ae)} STX, paid straight to this wallet.` : `“${O.title}” is free again ✓`, be = null, oe(B, !0);
    } catch (de) {
      o = de.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const ue = (B) => `${location.origin}${location.pathname}?release=${B}`;
  function V(B) {
    ne = { for: B, loading: !0 }, fe = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(B)).then(
      (O) => {
        const ae = Array.isArray(O == null ? void 0 : O.songs) ? O.songs.filter((de) => Number.isSafeInteger(de == null ? void 0 : de.id) && typeof de.title == "string") : null;
        ne = ae ? { for: B, songs: ae, more: !!O.more } : { for: B, error: "Your songs could not be read right now." };
      },
      (O) => {
        ne = { for: B, error: O.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function oe(B, O = !1) {
    !O && (te == null ? void 0 : te.for) === B && e.now() - te.at < 6e4 || (te = { for: B, list: (te == null ? void 0 : te.for) === B ? te.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(B)).then((ae) => {
      Array.isArray(ae == null ? void 0 : ae.releases) && (te = { for: B, list: ae.releases.filter(If), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function he(B) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const O = se.value.trim().replace(/^#/, ""), ae = w0({ title: v.value.trim(), subtitle: F.value.trim(), tracks: [...fe], cover: O ? Number(O) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const de = { artist: B, hash: w2(ae), issued: e.now() }, Ce = await e.sign(B, GL(de));
        s = "Releasing…", e.changed();
        const at = await e.json("/radio/release/create", Ql({ definition: ae, request: de, signature: Ce }));
        o = `${at.existing ? "Already released" : "Released"} ✓ “${at.title}”. Its link is below.`, fe = [], v.value = "", se.value = "", e.audition.stop(), oe(B, !0);
      } catch (O) {
        o = O.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const nt = () => {
    queueMicrotask(() => e.audition.stop());
  }, it = /* @__PURE__ */ new Set();
  function Ae(B) {
    const O = fe.map((I) => B.find((Q) => Q.id === I)).filter((I) => !!I), ae = se.value.trim().replace(/^#/, ""), de = /^\d{1,9}$/.test(ae) ? Number(ae) : null, Ce = e.art.cover(de), at = O[0] ? e.art.song(O[0].id, !0) : null, _e = Re("div", "", "ppp-release-preview");
    _e.append(Re("p", "How it will look", "ppp-featured__h"));
    const pe = Re("p", "", "ppp-release-in__h"), Ve = Re("b", v.value.trim() || "Untitled"), je = Re("span", `${F.value.trim() || e.who(e.main())} · ${O.length} ${O.length === 1 ? "song" : "songs"}`);
    pe.append(Ve, je);
    const It = Re("div", "", "ppp-rel-top");
    It.append(eu(de ? Ce : at || "", "💿", "", "is-cover"), pe), _e.append(It, P(O.map((I) => ({ id: I.id, title: I.title })), Ce));
    const on = O.filter((I) => e.art.song(I.id, !0) === null).length, dn = [];
    de && !Ce && dn.push(`Looking for an image in #${de}… If none appears, that inscription is not a picture.`), on && dn.push(`Finding artwork for ${on} ${on === 1 ? "song" : "songs"}…`), !on && O.some((I) => e.art.song(I.id, !1) === "") && dn.push(`A numbered square is a song with no artwork of its own${Ce ? ": it shows the cover, dimmed" : ""}.`);
    for (const I of dn) _e.append(Re("p", I, "ppp-mute"));
    return v.oninput = () => {
      Ve.textContent = v.value.trim() || "Untitled";
    }, F.oninput = () => {
      je.textContent = `${F.value.trim() || e.who(e.main())} · ${O.length} ${O.length === 1 ? "song" : "songs"}`;
    }, se.onchange = () => e.changed(), _e;
  }
  function Fe() {
    var ae;
    const B = e.main();
    if (!t || !B)
      return ne && (ne = null, fe = [], nt()), null;
    const O = [Re("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (ne && ne.for !== B && (ne = null, fe = [], it.clear(), nt()), !ne) O.push(In("Show the songs in my wallet", () => V(B), "primary"));
    else if (ne.loading) O.push(Re("p", "Reading your wallet…", "ppp-cyan"));
    else if (ne.error) O.push(Re("p", ne.error, "ppp-warn"), In("Try again", () => V(B)));
    else if (!ne.songs.length) O.push(Re("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      O.push(Re("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const de = Re("div", "", "ppp-release-songs");
      for (const _e of ne.songs) {
        const pe = fe.indexOf(_e.id), Ve = Re("div", "", "ppp-release-song" + (pe >= 0 ? " is-on" : "")), je = e.audition.state(_e.id);
        je !== "idle" && it.add(_e.id);
        const It = In(je === "playing" ? "❚❚" : je === "loading" ? "…" : "▶", () => e.audition.toggle(_e.id), "ppp-release-hear" + (je === "playing" ? " is-on" : ""));
        It.setAttribute("aria-label", je === "playing" ? `Stop ${_e.title}` : `Listen to ${_e.title}`), It.title = je === "error" ? "This song could not be played just now" : je === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const on = e.art.song(_e.id, pe >= 0 || it.has(_e.id)), dn = In("", () => {
          fe = pe >= 0 ? fe.filter((I) => I !== _e.id) : [...fe, _e.id], e.changed();
        }, "ppp-release-pick");
        dn.setAttribute("aria-pressed", String(pe >= 0)), dn.append(Re("i", pe >= 0 ? String(pe + 1) : "+"), Re("b", _e.title), Re("span", je === "error" ? "could not play" : `${_e.artist ? _e.artist + " · " : ""}#${_e.id}`, je === "error" ? "ppp-warn" : "")), Ve.append(It, eu(on || "", on === "" ? "♪" : "", ""), dn), de.append(Ve);
      }
      O.push(de), ne.more && O.push(Re("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !F.value && fe.length && (F.value = ((ae = ne.songs.find((_e) => _e.id === fe[0])) == null ? void 0 : ae.artist) || "");
      const Ce = fe.length === 0 ? "release" : fe.length === 1 ? "single" : fe.length <= 6 ? "EP" : "album", at = In(fe.length ? `Sign and release this ${Ce} · ${fe.length} ${fe.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void he(B), "primary");
      at.disabled = !fe.length || !!s, O.push(v, F, se), fe.length && O.push(Ae(ne.songs)), O.push(at);
    }
    if (s && O.push(Re("p", s, "ppp-cyan")), o && !a && O.push(Re("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), oe(B), (te == null ? void 0 : te.for) === B && te.list.length) {
      O.push(Re("p", "Your releases", "ppp-featured__h"));
      for (const de of te.list) {
        const Ce = Re("div", "", "ppp-release-row"), at = Re("span", "", "ppp-release-row__t"), _e = BigInt(/^\d{1,12}$/.test(de.price ?? "") ? de.price : "0"), pe = _e > 0n ? ` · ${Xr(_e)} STX · ${(de.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (at.append(Re("b", de.title), Re("span", `${sw(de)} · added by ${de.added.toLocaleString()} ${de.added === 1 ? "player" : "players"}${pe}`)), Ce.append(at, Yr("release-link:" + de.id, "Copy link", () => ue(de.id), "tiny", e.changed)), n.sales) {
          const je = In("Price", () => H(de.id, "price", _e > 0n ? Xr(_e) : ""), "tiny");
          je.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === de.id && be.what === "price")), Ce.append(je);
        }
        if (n.copies && e.copies) {
          const je = In("Send copies", () => H(de.id, "copies"), "tiny");
          je.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === de.id && be.what === "copies")), Ce.append(je);
        }
        if (O.push(Ce), (be == null ? void 0 : be.id) !== de.id) continue;
        const Ve = Re("div", "", "ppp-release-way");
        if (be.what === "price" && n.sales) {
          const je = In("Sign this price", () => void ie(B, de), "primary");
          je.disabled = !!s, Ve.append(
            Re("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            xe,
            je
          );
        } else be.what === "copies" && n.copies && e.copies && Ve.append(...e.copies(B, { id: de.id, title: de.title }));
        Ve.childNodes.length && O.push(Ve);
      }
    }
    return O;
  }
  const ht = () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(ne != null && ne.songs) && !!e.main()), Ee = () => t ? D() : [];
  return { sync: Ue, albums: $, banner: ce, manage: ke, fold: Fe, wantsArt: ht, enabled: () => t === !0, all: Ee, isArchived: (B) => w().has(B) || Ee().some((O) => O.id === B && O.hidden), putAway: (B, O) => A(O ? "hide" : "show", B), removeAlbum: (B) => A("remove", B), gave: (B, O) => {
    const ae = e.player().address;
    ae && (L(ae, B, !0), Array.isArray(O) && g(ae, O, !0), e.changed());
  }, buyBox: Ne, buyState: et, owned: Xt, note: () => o, busy: () => k };
}
const Cf = "xtrata.radio.replace.v1", ur = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, cs = (e, t, n = "") => {
  const r = ur("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, iw = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function UB(e) {
  let n = (() => {
    try {
      const k = JSON.parse(e.store.get(Cf) || "null");
      return k && typeof k.old == "string" ? k : null;
    } catch {
      return null;
    }
  })();
  const r = (k) => {
    n = k, e.store.set(Cf, k ? JSON.stringify(k) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function u(k) {
    o || (s == null ? void 0 : s.for) === k && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(k) + "&limit=1").then(
      (S) => {
        s = { for: k, n: Number.isSafeInteger(S == null ? void 0 : S.total) ? S.total : null, at: Date.now() };
      },
      () => {
        s = { for: k, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function l(k) {
    k.listening && (i = "", r({ old: k.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function w(k) {
    var N;
    if (!n) return null;
    n.removed && k.listening === n.old && (n = { old: n.old }, e.store.set(Cf, JSON.stringify(n)));
    const S = [], L = (X, re) => S.push(ur("p", `Replacing your old player · step ${X} of 3 · ${re}`, "ppp-cyan")), U = () => cs("Stop · keep my old player", g, "quiet");
    if (k.listening && k.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      S.push(ur("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), k.phrase && !k.backedUp ? S.push(ur("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), cs("Back up my player · 24 words", e.backup, "primary")) : k.backedUp && S.push(ur("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const X = k.passkeyName ? `the one called “${k.passkeyName}”` : "the newest one";
      return S.push(ur("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${X}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), S.push(cs("Done", g, "quiet")), S;
    }
    if (!k.listening || n.removed)
      return n.removed ? (L(3, "claim your new player"), S.push(ur("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), S.push(cs("Hide this", g, "quiet")), S) : null;
    if (u(n.old), k.step === "locked" || k.step === "intro")
      return L(1, "empty it"), S.push(ur("p", "Unlock your old player so it can be emptied."), cs("Unlock my old player", e.unlock, "primary"), U()), S;
    const D = e.keepBoth(k), A = (X) => (L(1, "empty it"), S.push(ur("p", X, "ppp-warn")), D && S.push(cs("Keep both players instead", () => {
      g(), D();
    }, "primary")), S.push(U()), S);
    if (k.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return L(1, "empty it"), S.push(ur("p", "Checking what this player has…", "ppp-mute"), U()), S;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((N = k.award) == null ? void 0 : N.state) === "claimed" && k.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (k.depositPending || k.entries.some((X) => ["prepared", "signed", "unknown", "pending"].includes(String(X.status))))
      return L(1, "empty it"), S.push(ur("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), U()), S;
    if (k.balance === void 0)
      return L(1, "empty it"), S.push(ur("p", "Checking what it holds…", "ppp-mute"), U()), S;
    if (k.balance > e.dust(k))
      return L(1, "empty it"), S.push(ur("p", `It holds ${iw(k.balance)} STX. Send it back${k.returnTo ? ` to ${e.who(k.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), k.returnTo || k.gift ? S.push(cs("Send everything back", e.returnAll, "primary")) : S.push(ur("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), cs("Connect Stacks wallet", Ku, "primary")), S.push(U()), S;
    L(2, "remove it from this device"), S.push(ur("p", k.balance > 0n ? `Empty ✓ (the ${iw(k.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), S.push(ur("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const E = cs(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (X) => {
        i = /cancel/i.test((X == null ? void 0 : X.message) || "") ? "" : (X == null ? void 0 : X.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return E.disabled = a || !!k.busy, S.push(E, U()), i && S.push(ur("p", i, "ppp-warn")), S;
  }
  return { active: d, claiming: f, start: l, stop: g, lines: w };
}
const cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pa = (e, t, n = "") => {
  const r = cn("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, DB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function FB(e) {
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
        const w = encodeURIComponent(g), [k, S] = await Promise.all([e.json("/radio/release/songs?wallet=" + w), e.json("/radio/release/images?wallet=" + w)]);
        if (!Array.isArray(k == null ? void 0 : k.songs) || !Array.isArray(S == null ? void 0 : S.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: k.songs.filter((L) => Number.isSafeInteger(L == null ? void 0 : L.id)).map((L) => ({ id: L.id, title: String(L.title ?? "") })),
          images: S.images.filter((L) => Number.isSafeInteger(L)),
          more: !!k.more || !!S.more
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
        const k = await e.signGive(g.id, w, { title: g.title, copy: g.copy }), S = await e.json("/radio/release/give", DB(k));
        e.gave(S == null ? void 0 : S.albums, S == null ? void 0 : S.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (k) {
        const S = (k == null ? void 0 : k.message) || "";
        o = /cancel/i.test(S) ? "" : S || "It was not given. Try again.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  function l(g) {
    const w = e.player();
    if (!w.address) return null;
    const k = w.address, S = [];
    if (S.push(cn("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !w.unlocked)
      return S.push(cn("p", "Unlock your player first.", "ppp-warn")), S;
    const L = u(k);
    if (a || (a = cn("input"), a.type = "text", a.placeholder = "SP… address of your other player", a.autocomplete = "off", a.spellcheck = !1, a.setAttribute("aria-label", "Address of the player to move to"), a.oninput = () => {
      i = a.value;
    }), !L) {
      a.value = i;
      const R = Pa("Move to this player", () => {
        const b = i.trim();
        if (!jn(b)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (b === k) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(k), b), i = "", o = "", e.changed();
      }, "tiny"), M = cn("div", "", "ppp-pick");
      return M.append(a, " ", R), S.push(M), o && S.push(cn("p", o, "ppp-warn")), S;
    }
    const U = cn("p", "Moving to ", "");
    if (U.append(cn("code", L, "ppp-addr-full"), " ", Pa("Change", () => {
      e.store.set(t(k), null), e.changed();
    }, "tiny")), S.push(U), !g) return S;
    const D = e.busy() || !!s, A = e.copies();
    S.push(cn("p", "1 · Your copies of editions", "ppp-cyan")), A.length || S.push(cn("p", "This player has no copies of editions.", "ppp-mute"));
    for (const R of A) {
      const M = cn("p", `${R.title} · No. ${R.copy} `, "");
      if (R.plays) M.append(cn("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const b = Pa(s === R.id ? "Confirm in the box below…" : "Give to that player", () => void f(R, L), "tiny");
        b.disabled = D, M.append(b);
      }
      S.push(M);
    }
    S.push(cn("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== k || n.error && Date.now() - n.at > 3e4) && (r || d(k));
    const E = e.sent(), N = e.record(), X = (R, M) => {
      const b = cn("p", `#${R} · ${M} `, ""), _ = E[String(R)];
      if (_) {
        b.append(cn("span", _.to === L ? "on its way ✓ " : `sent to ${_.to} `, "ppp-ok"));
        const W = cn("a", "tx");
        W.href = e.explorer(_.txid), W.target = "_blank", W.rel = "noopener", b.append(W);
      } else {
        const W = Pa("Send", () => void e.sendInscription(R, L), "tiny");
        W.disabled = D, b.append(W);
      }
      return b;
    };
    if (!n || n.for !== k || r) S.push(cn("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) S.push(cn("p", n.error, "ppp-warn"), Pa("Try again", () => void d(k), "tiny"));
    else {
      const R = n.view;
      R.songs.length && S.push(cn("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const M of R.songs) S.push(X(M.id, `${M.title || "Song"} (song)`));
      for (const M of R.images) M !== N && S.push(X(M, "image"));
      R.more && S.push(cn("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    N !== null && S.push(X(N, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && N === null && S.push(cn("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), S.push(cn("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), S.push(cn("p", "3 · Last, the STX", "ppp-cyan"));
    const re = e.linked();
    if (re) S.push(cn("p", `This player is linked to ${re}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === L) S.push(cn("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      S.push(cn("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const R = Pa("Send returns to that player", () => e.setReturnTo(L), "tiny");
      R.disabled = D, S.push(R);
    }
    return S.push(cn("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && S.push(cn("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), S;
  }
  return { body: l };
}
const jB = "xtrata.xyz/radio/listener", RB = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, tu = 10, aw = 7 * 24 * 60 * 60 * 1e3, z2 = (e) => ({
  domain: fr({ name: qt(jB), version: qt("1"), "chain-id": Fn(1) }),
  message: fr({
    purpose: qt(RB[e.action]),
    action: qt(e.action),
    listener: qt(e.listener),
    wallet: qt(e.wallet),
    issued: Fn(e.issued)
  })
}), zB = (e) => p0(g0(FC(z2(e))));
function VB(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? LI(TI(zB(e), t0(n)), Ko.Mainnet) : null;
  } catch {
    return null;
  }
}
function cw(e) {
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
const qe = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, wr = (e, t, n = "tiny") => {
  const r = qe("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Lf = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), nu = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), ru = (e) => /cancel|reject|denied|closed|not now/i.test(e), XB = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;
function GB(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let a = !1, u = null, d = !1, f = "", l = "", g = "", w = !1, k = "", S = "", L = null, U = "", D = "", A = !1, E = "", N = null, X = null, re = !1, R = !1;
  const M = (ne, fe = !1) => {
    D = ne, A = fe, e.changed();
  }, b = (ne) => {
    k = ne, e.changed();
  };
  async function _(ne, fe = !1) {
    if (!(s || !fe && n === ne && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let te;
        if (e.player().canSign) {
          const F = await e.readOwn();
          te = (await e.json("/radio/listener", Lf({ request: F.request, listenerSignature: F.signature }))).view;
        } else te = (await e.json("/radio/listener?listener=" + encodeURIComponent(ne))).view;
        const v = cw(te);
        if (!v || v.listener !== ne) throw new Error("unreadable");
        t = v, n = ne, r = "";
      } catch {
        n = ne, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const W = (ne) => [ne, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((fe) => fe.wallet)) ?? []];
  async function z(ne) {
    if (!a) {
      a = !0, e.changed();
      try {
        await Promise.all(W(ne).map(async (fe) => {
          const te = i.get(fe);
          if (!(te != null && te.songs && Date.now() - te.at < 12e4))
            try {
              const v = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(fe));
              if (!Array.isArray(v == null ? void 0 : v.songs)) throw new Error("unreadable");
              i.set(fe, { at: Date.now(), more: !!v.more, songs: v.songs.filter((F) => Number.isSafeInteger(F == null ? void 0 : F.id)).map((F) => ({ id: F.id, title: String(F.title ?? ""), artist: String(F.artist ?? "") })) });
            } catch {
              i.set(fe, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        a = !1, e.changed();
      }
    }
  }
  async function q(ne) {
    const fe = await e.json("/radio/listener", Lf(ne)), te = cw(fe == null ? void 0 : fe.view);
    te && te.listener === n ? t = te : n && await _(n, !0);
  }
  async function J(ne) {
    const fe = await e.signWallet(ne.wallet, z2(ne)), te = VB(ne, fe);
    if (te === ne.wallet) return fe;
    if (!te) throw new Error("The wallet did not sign. Nothing changed.");
    return S = te, null;
  }
  const ye = (ne = !1) => {
    u = ne ? "choose" : "about", d = ne, f = "", l = "", g = "", k = "", S = "", L = null, N && (N.value = ""), D = "", e.changed();
  }, Pe = () => {
    u = null, k = "", S = "", e.changed();
  };
  async function Ue(ne) {
    const fe = g.trim();
    k = "";
    let te = fe, v = "";
    if (XB.test(fe)) {
      w = !0, e.changed();
      try {
        te = await e.resolveName(fe.toLowerCase()) ?? "";
      } catch {
        te = "";
      } finally {
        w = !1;
      }
      if (!te) {
        b(`Could not find a wallet for ${fe}. Check the name, or paste its SP address instead.`);
        return;
      }
      v = fe.toLowerCase();
    }
    if (!jn(te)) {
      b("Enter the wallet’s SP address, or its .btc name.");
      return;
    }
    if (te === ne) {
      b("That is this player itself. Enter another wallet.");
      return;
    }
    if (W(ne).includes(te)) {
      b(`${e.who(te)} is under this player already.`);
      return;
    }
    f = te, l = v || e.nameOf(te) || "", u = "sign", k = "", S = "", e.changed();
  }
  async function $(ne) {
    if (!U) {
      U = "join", k = "", S = "", e.changed();
      try {
        const fe = { action: "join", listener: ne, wallet: f, issued: e.now() }, te = await J(fe);
        if (!te) return;
        u = "confirm", e.changed();
        const v = await e.signListener("join", f, l || e.nameOf(f), fe.issued);
        if (v.request.issued !== fe.issued || v.request.wallet !== f || v.request.listener !== ne) throw new Error("The box signed something different. Nothing changed: try again.");
        await q({ request: v.request, walletSignature: te, listenerSignature: v.signature }), L = f, u = "done", i.delete(f), z(ne);
      } catch (fe) {
        const te = (fe == null ? void 0 : fe.message) || "";
        u = "sign", k = ru(te) ? "Stopped. Nothing changed. Sign again when you are ready." : te || "Nothing changed. Try again.";
      } finally {
        U = "", e.changed();
      }
    }
  }
  function P(ne, fe) {
    const te = qe("div", "", "ppp-walk"), v = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[u];
    te.append(qe("p", u === "done" ? "Added ✓" : `Add a wallet · step ${v} of 4`, "ppp-walk-step"));
    const F = e.busy() || !!U, se = () => wr(u === "done" ? "Finished" : "Cancel", Pe, "tiny");
    if (u === "about") {
      te.append(
        qe("p", "What joining means", "ppp-walk-title"),
        qe("p", "⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.", "ppp-warn"),
        qe("p", "This player can sign compilations of the songs a joined wallet holds."),
        qe("p", "Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new."),
        qe("p", "Only add a wallet of yours, or of someone you make music with.", "ppp-mute")
      );
      const V = qe("div", "", "ppp-walk-actions");
      return V.append(wr("I understand, continue", () => {
        u = "choose", e.changed();
      }, "primary"), " ", se()), te.append(V), te;
    }
    if (u === "choose") {
      te.append(qe("p", d ? "Which wallet next?" : "Which wallet?", "ppp-walk-title"));
      const V = qe("ol", "", "ppp-walk-list");
      V.append(
        qe("li", "Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else."),
        qe("li", "Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.")
      ), te.append(V), e.hasStacksWallet() || te.append(qe("p", "This browser has no Xverse or Leather. Open the radio in the browser where you use them.", "ppp-warn")), N || (N = qe("input"), N.type = "text", N.placeholder = "name.btc or SP… address", N.autocomplete = "off", N.spellcheck = !1, N.setAttribute("aria-label", "The .btc name or address of the wallet to add"), N.oninput = () => {
        g = N.value;
      }, N.onkeydown = (it) => {
        it.key === "Enter" && Ue(ne);
      }), document.activeElement !== N && (N.value = g);
      const oe = wr(w ? "Looking up…" : "Next", () => void Ue(ne), "primary");
      oe.disabled = w;
      const he = qe("div", "", "ppp-pick");
      he.append(N, " ", oe), te.append(he), k && te.append(qe("p", k, "ppp-warn"));
      const nt = qe("div", "", "ppp-walk-actions");
      return nt.append(se()), te.append(nt), te;
    }
    const xe = `${l ? l + " · " : ""}${f}`;
    if (u === "sign") {
      if (te.append(qe("p", "Sign in Xverse or Leather", "ppp-walk-title"), qe("p", "Adding:"), qe("code", xe, "ppp-addr-full")), S) {
        te.append(qe("p", `Xverse or Leather signed as ${e.who(S)} (${S}), not the wallet above: it was still on that account. Nothing changed.`, "ppp-warn"));
        const nt = qe("div", "", "ppp-walk-actions"), it = wr(`Add ${e.who(S)} instead`, () => {
          if (S === ne || W(ne).includes(S)) {
            b(`${e.who(S)} is ${S === ne ? "this player itself" : "under this player already"}. Switch the extension to the wallet above, then sign again.`);
            return;
          }
          f = S, l = e.nameOf(S) || "", S = "", k = "", e.changed();
        }, "tiny");
        return nt.append(wr("I switched: sign again", () => void $(ne), "primary"), " ", it, " ", se()), te.append(nt), k && te.append(qe("p", k, "ppp-warn")), te;
      }
      te.append(qe("p", "Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.", "ppp-mute"));
      const V = qe("div", "", "ppp-walk-actions"), oe = wr(U ? "Waiting for Xverse or Leather…" : "Sign", () => void $(ne), "primary");
      oe.disabled = F;
      const he = wr("Change wallet", () => {
        u = "choose", k = "", e.changed();
      }, "tiny");
      return he.disabled = !!U, V.append(oe, " ", he, " ", se()), te.append(V), U && te.append(qe("p", "Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.", "ppp-mute")), k && te.append(qe("p", k, "ppp-warn")), te;
    }
    if (u === "confirm") {
      te.append(
        qe("p", "Now confirm in your player", "ppp-walk-title"),
        qe("p", "Xverse or Leather signed ✓", "ppp-ok"),
        qe("p", "Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.")
      );
      const V = qe("div", "", "ppp-walk-actions");
      return V.append(wr("Show me the box", () => e.showBox(), "primary")), te.append(V), te;
    }
    const be = L, H = fe.members.find((V) => V.wallet === be), ie = i.get(be);
    te.append(qe("p", `${e.who(be)} is under your player`, "ppp-walk-title")), te.append(qe("p", ie ? ie.songs ? `${ie.songs.length}${ie.more ? "+" : ""} song${ie.songs.length === 1 ? "" : "s"} now count as this player’s.` : "Its songs could not be read right now: they show below once they can." : "Checking its songs…", ie != null && ie.songs ? "ppp-ok" : "ppp-mute")), H && te.append(qe("p", `It can be your main name from ${nu(Math.max(H.joinedAt + aw, fe.nextPrimaryAt ?? 0))}.`, "ppp-mute"));
    const ue = qe("div", "", "ppp-walk-actions");
    return fe.members.length < tu && ue.append(wr("Add another wallet", () => ye(!0), "primary"), " "), ue.append(se()), te.append(ue), fe.members.length < tu && te.append(qe("p", "For another wallet, switch Xverse or Leather to it first.", "ppp-mute")), te;
  }
  async function ce(ne, fe) {
    if (!U) {
      U = "primary" + fe, S = "", M(`Step 1 of 2: sign in Xverse or Leather as ${e.who(fe)}. Switch to that wallet in the extension first.`, !0);
      try {
        const te = { action: "primary", listener: ne, wallet: fe, issued: e.now() }, v = await J(te);
        if (!v) {
          M(`Xverse or Leather signed as ${e.who(S)}, not ${e.who(fe)}. Switch to ${e.who(fe)} in the extension, then tap Make main name again.`);
          return;
        }
        M("Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).", !0);
        const F = await e.signListener("primary", fe, e.nameOf(fe), te.issued);
        await q({ request: F.request, walletSignature: v, listenerSignature: F.signature }), M(`Main name set ✓ Your player now shows as ${e.who(fe)}.`, !0);
      } catch (te) {
        const v = (te == null ? void 0 : te.message) || "";
        M(ru(v) ? "Stopped. Nothing changed." : v || "Nothing changed. Try again.");
      } finally {
        U = "", e.changed();
      }
    }
  }
  async function Ie(ne, fe, te) {
    if (!U) {
      U = ne + fe, M("Tap to confirm in your player’s box (lit up above).", !0);
      try {
        const v = await e.signListener(ne, fe, e.nameOf(fe));
        await q({ request: v.request, listenerSignature: v.signature }), ne === "leave" && i.delete(fe), M(te, !0);
      } catch (v) {
        const F = (v == null ? void 0 : v.message) || "";
        M(ru(F) ? "Stopped. Nothing changed." : F || "Nothing changed. Try again.");
      } finally {
        U = "", e.changed();
      }
    }
  }
  async function Ne(ne) {
    var fe;
    if (!U) {
      U = "out" + ne, S = "", M(`Sign in Xverse or Leather as ${e.who(ne)}. Switch to that wallet in the extension first.`, !0);
      try {
        const te = { action: "leave", listener: "", wallet: ne, issued: e.now() }, v = await J(te);
        if (!v) {
          M(`Xverse or Leather signed as ${e.who(S)}, not ${e.who(ne)}. Switch to it in the extension, then try again.`);
          return;
        }
        const F = await e.json("/radio/listener", Lf({ request: te, walletSignature: v }));
        E = "", X && (X.value = ""), (fe = F == null ? void 0 : F.view) != null && fe.listener && F.view.listener === n && await _(n, !0), M(`Taken out ✓ ${e.who(ne)} is no longer under that player.`, !0);
      } catch (te) {
        const v = (te == null ? void 0 : te.message) || "";
        M(ru(v) ? "Stopped. Nothing changed." : v || "Nothing changed. Try again.");
      } finally {
        U = "", e.changed();
      }
    }
  }
  function et() {
    const ne = e.player().root;
    if (!t || t.listener !== ne) return "";
    const fe = t.members.length, te = t.primary ? e.who(t.primary.wallet) : "";
    return te ? `${te}${fe ? ` + ${fe} wallet${fe === 1 ? "" : "s"}` : ""}` : fe ? `${fe} wallet${fe === 1 ? "" : "s"}` : "";
  }
  function Xt(ne) {
    var ht;
    const fe = e.player();
    if (!fe.root) return null;
    const te = fe.root;
    if (fe.canSign && (n !== te || !s && r && Date.now() - o > 3e4 || Date.now() - o > 6e4) && _(te), !ne) return [];
    const v = [];
    if (!fe.unlocked)
      return v.push(qe("p", "Unlock your player first.", "ppp-warn")), v;
    if (!fe.canSign)
      return v.push(qe("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), v;
    if (s && !t)
      return v.push(qe("p", "Checking the wallets under this player…", "ppp-mute")), v;
    if (r || !t || t.listener !== te)
      return v.push(qe("p", r || "Checking…", "ppp-warn"), wr("Try again", () => void _(te, !0))), v;
    const F = t, se = e.busy() || !!U, xe = e.now();
    if (u)
      return v.push(P(te, F)), v;
    v.push(qe("p", "Your other Stacks wallets, under this player: their names and songs in one place, as one holder.", "ppp-mute"));
    const be = qe("p", "Main name: ");
    F.primary ? be.append(qe("strong", e.who(F.primary.wallet)), F.primary.source === "linked" ? " (your linked wallet)" : "") : be.append(qe("span", "none yet (the player shows under its own address)", "ppp-mute")), v.push(be), F.previous && v.push(qe("p", `Previously ${e.who(F.previous.wallet)}, shown beside it until ${nu(F.previous.until)}.`, "ppp-mute")), F.nextPrimaryAt && v.push(qe("p", `The main name can change again from ${nu(F.nextPrimaryAt)} (once a week).`, "ppp-mute"));
    const H = qe("div", "", "ppp-umbrella-list"), ie = (Ee) => {
      var Ye;
      return ((Ye = F.primary) == null ? void 0 : Ye.wallet) === Ee;
    }, ue = (Ee, Ye) => {
      if (ie(Ee)) return qe("span", "main name ✓", "ppp-ok");
      const He = Math.max(Ye !== null ? Ye + aw : 0, F.nextPrimaryAt ?? 0);
      if (He > xe) return qe("span", `main name from ${nu(He)}`, "ppp-mute");
      const Tt = wr(U === "primary" + Ee ? "Signing…" : "Make main name", () => void ce(te, Ee));
      return Tt.disabled = se, Tt;
    }, V = (Ee, Ye, He) => {
      const Tt = qe("div", "", "ppp-umbrella-row"), We = qe("div", "", "ppp-umbrella-who");
      We.append(qe("strong", e.who(Ee)), qe("span", " · " + Ye, "ppp-mute"), qe("code", Ee, "ppp-addr-full"));
      const B = qe("div", "", "ppp-umbrella-act");
      return B.append(...He), Tt.append(We, B), Tt;
    };
    F.linked && H.append(V(F.linked, "linked to this player", [ue(F.linked, null)]));
    for (const Ee of F.members) {
      const Ye = wr(Ee.hidden ? "Show" : "Hide", () => void Ie(Ee.hidden ? "show" : "hide", Ee.wallet, Ee.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      Ye.disabled = se || !Ee.hidden && ie(Ee.wallet), !Ee.hidden && ie(Ee.wallet) && (Ye.title = "The wallet with the main name is always shown.");
      const He = wr(U === "leave" + Ee.wallet ? "Confirm…" : "Take out", () => void Ie("leave", Ee.wallet, `Taken out ✓ ${e.who(Ee.wallet)} is no longer under this player. Anything made before stays.`));
      He.disabled = se, H.append(V(Ee.wallet, Ee.hidden ? "hidden" : "joined", [ue(Ee.wallet, Ee.joinedAt), Ye, He]));
    }
    if (v.push(H), v.push(qe("p", `${F.members.length} of ${tu} wallets joined. Album wallets are part of your player already and never count.`, "ppp-mute")), v.push(qe("p", ((ht = F.primary) == null ? void 0 : ht.source) === "chosen" ? `Your plays, likes and awards are credited to ${e.who(F.primary.wallet)}, your main name. Returns still go only to ${F.linked ? e.who(F.linked) : "where the money came from"}.` : "Choose a main name and your plays, likes and awards are credited to it. Returns never move: they still go only to your linked wallet.", "ppp-mute")), F.members.length < tu) {
      const Ee = wr("＋ Add a wallet", () => ye(), "primary ppp-umbrella-add");
      Ee.disabled = se, v.push(Ee);
    }
    D && v.push(qe("p", D, A ? "ppp-ok" : "ppp-warn"));
    const oe = qe("details", "", "ppp-umbrella-fold");
    oe.open = re, oe.ontoggle = () => {
      re !== oe.open && (re = oe.open, e.changed());
    };
    const he = W(te);
    let nt = 0, it = 0, Ae = 0;
    for (const Ee of he) {
      const Ye = i.get(Ee);
      Ye && (Ae++, Ye.songs ? nt += Ye.songs.length : it++);
    }
    if (oe.append(qe("summary", Ae === he.length ? `Songs across your wallets (${nt}${it ? "+" : ""})` : "Songs across your wallets")), re) {
      he.some((Ye) => !i.has(Ye)) && !a && z(te);
      for (const Ye of he) {
        const He = i.get(Ye), Tt = Ye === te ? "this player" : e.who(Ye);
        if (!He) {
          oe.append(qe("p", `${Tt}: checking…`, "ppp-mute"));
          continue;
        }
        if (!He.songs) {
          oe.append(qe("p", `${Tt}: unavailable right now`, "ppp-warn"));
          continue;
        }
        const We = qe("p", "");
        if (We.append(qe("strong", Tt), ` · ${He.songs.length}${He.more ? "+" : ""} song${He.songs.length === 1 ? "" : "s"}`), oe.append(We), He.songs.length) {
          const B = qe("ul", "", "ppp-umbrella-songs");
          for (const O of He.songs.slice(0, 40)) B.append(qe("li", `#${O.id} · ${O.title || "Song"}${O.artist ? ` · ${O.artist}` : ""}`));
          He.songs.length > 40 && B.append(qe("li", `and ${He.songs.length - 40} more`, "ppp-mute")), oe.append(B);
        }
      }
      Ae === he.length && oe.append(qe("p", it ? `${nt} songs so far; ${it} wallet${it === 1 ? "" : "s"} could not be read.` : `${nt} songs in all, under one holder.`, "ppp-mute"));
      const Ee = wr("Look again", () => {
        i.clear(), z(te);
      });
      Ee.disabled = a, oe.append(Ee);
    }
    v.push(oe);
    const Fe = qe("details", "", "ppp-umbrella-fold");
    if (Fe.open = R, Fe.ontoggle = () => {
      R !== Fe.open && (R = Fe.open, e.changed());
    }, Fe.append(qe("summary", "A wallet of yours under someone else’s player?")), R) {
      Fe.append(qe("p", "The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.", "ppp-mute")), X || (X = qe("input"), X.type = "text", X.placeholder = "SP… address of your wallet", X.autocomplete = "off", X.spellcheck = !1, X.setAttribute("aria-label", "Address of your wallet to take out"), X.oninput = () => {
        E = X.value;
      }), document.activeElement !== X && (X.value = E);
      const Ee = wr(U.startsWith("out") ? "Signing…" : "Take it out", () => {
        const He = E.trim();
        if (!jn(He)) {
          M("Enter a Stacks address starting SP.");
          return;
        }
        Ne(He);
      });
      Ee.disabled = se;
      const Ye = qe("div", "", "ppp-pick");
      Ye.append(X, " ", Ee), Fe.append(Ye);
    }
    return v.push(Fe), v;
  }
  function tt() {
    const ne = e.player().root;
    return !ne || !t || t.listener !== ne ? null : W(ne).map((fe) => ({ wallet: fe, songs: i.has(fe) ? i.get(fe).songs : void 0 }));
  }
  function ke() {
    const ne = e.player().root;
    ne && (i.clear(), (t == null ? void 0 : t.listener) === ne ? z(ne) : _(ne).then(() => {
      (t == null ? void 0 : t.listener) === ne && z(ne);
    }));
  }
  return {
    body: Xt,
    summary: et,
    songsByWallet: tt,
    readSongs: ke,
    mainWallet: () => {
      var ne;
      return (ne = t == null ? void 0 : t.primary) == null ? void 0 : ne.wallet;
    },
    /** The main name the player CHOSE (stage 2: plays, likes and awards are credited to it), or undefined. */
    chosenMain: () => {
      var fe;
      const ne = e.player().root;
      return ne && (t == null ? void 0 : t.listener) === ne && ((fe = t.primary) == null ? void 0 : fe.source) === "chosen" ? t.primary.wallet : void 0;
    },
    /** The player's other wallets (linked, then joined, hidden ones included), or null while not read yet. */
    otherWallets: () => {
      const ne = e.player().root;
      return ne && (t == null ? void 0 : t.listener) === ne ? [...t.linked ? [t.linked] : [], ...t.members.map((fe) => fe.wallet)] : null;
    },
    walking: () => u !== null,
    refresh: () => {
      n = "", i.clear(), e.changed();
    }
  };
}
const gt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, So = (e, t, n = "tiny") => {
  const r = gt("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, qB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), KB = (e) => /cancel|reject|denied|closed|not now/i.test(e);
function YB(e) {
  let t = null, n = [], r = "", s = "", o = "", i = "", a = !1, u = null, d = !1, f = null;
  const l = {};
  function g(A, E, N, X, re, R) {
    let M = l[A];
    return M || (M = gt("input"), M.type = "text", M.placeholder = E, M.autocomplete = "off", M.maxLength = X, M.setAttribute("aria-label", N), M.oninput = () => R(M.value), l[A] = M), document.activeElement !== M && (M.value = re()), M;
  }
  function w(A, E = !1) {
    !E && (f == null ? void 0 : f.for) === A && Date.now() - f.at < 6e4 || (f = { for: A, list: (f == null ? void 0 : f.for) === A ? f.list : [], at: Date.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(A)).then(
      (N) => {
        Array.isArray(N == null ? void 0 : N.releases) && (f = { for: A, at: Date.now(), list: N.releases.filter((X) => typeof (X == null ? void 0 : X.id) == "string" && typeof (X == null ? void 0 : X.title) == "string" && X.compilation) });
      },
      () => {
      }
    ).finally(e.changed));
  }
  const k = () => {
    t = "kind", n = [], r = "", o = "", i = "", u = null, d = !1;
    const A = e.mainWallet();
    s = A ? e.who(A) : "";
    for (const E of Object.keys(l)) l[E].value = "";
    e.readSongs(), e.changed();
  }, S = () => {
    t = null, i = "", e.changed();
  };
  async function L(A, E) {
    if (a) return;
    let N;
    try {
      N = w0({ title: r.trim(), subtitle: s.trim(), tracks: [...n], cover: /^\d{1,9}$/.test(o.trim().replace(/^#/, "")) ? Number(o.trim().replace(/^#/, "")) : null });
    } catch (re) {
      i = re.message, t = "name", e.changed();
      return;
    }
    const X = new Set(n.map((re) => {
      var R;
      return (R = E.find((M) => {
        var b;
        return (b = M.songs) == null ? void 0 : b.some((_) => _.id === re);
      })) == null ? void 0 : R.wallet;
    }).filter(Boolean)).size;
    a = !0, i = "", e.changed();
    try {
      const re = await e.sign(N, X), R = await e.json("/radio/release/create", qB({ definition: re.definition, request: re.request, signature: re.signature, compilation: !0 }));
      u = { id: String(R.id), title: String(R.title ?? N.title), existing: !!R.existing }, t = "done", w(A, !0);
    } catch (re) {
      const R = (re == null ? void 0 : re.message) || "";
      i = KB(R) ? "Stopped. Nothing was made. Confirm again when you are ready." : R || "Nothing was made. Try again.";
    } finally {
      a = !1, e.changed();
    }
  }
  function U(A) {
    const E = gt("div", "", "ppp-walk"), N = e.songs(), X = { kind: 0, pick: 1, name: 2, sign: 3, done: 3 }[t];
    E.append(gt("p", t === "done" ? "Made ✓" : t === "kind" ? "Make an album" : `Free album · step ${X} of 3`, "ppp-walk-step"));
    const re = (...q) => {
      const J = gt("div", "", "ppp-walk-actions");
      return J.append(...q), J;
    }, R = () => So(t === "done" ? "Finished" : "Cancel", S), M = (q) => N == null ? void 0 : N.flatMap((J) => J.songs ?? []).find((J) => J.id === q);
    if (t === "kind") {
      E.append(gt("p", "What are you making?", "ppp-walk-title"));
      const q = (J, ye, Pe, Ue) => {
        const $ = gt("button", "", "ppp-compile-kind " + Ue);
        return $.type = "button", $.append(gt("b", J), gt("span", ye)), $.onclick = Pe, $;
      };
      return E.append(
        q("An edition for the shop", "CD or vinyl, numbered copies, a price, in the record shop. Each sale is split equally by song between the wallets that hold them. Made in Masters.", () => {
          t = null, e.changed(), e.openMasters();
        }, "is-primary"),
        q("A free album to share", "A link anyone can add to their player for free. Each play pays whichever wallet holds that song. No price, no copies.", () => {
          t = "pick", i = "", e.changed();
        }, ""),
        re(R())
      ), E;
    }
    if (t === "pick") {
      if (E.append(
        gt("p", "Pick the songs", "ppp-walk-title"),
        gt("p", `Tap songs in the order they should play (up to ${zc}). Tap one again to take it out.`, "ppp-mute")
      ), !N)
        return E.append(gt("p", "Reading your wallets…", "ppp-mute"), re(R())), E;
      for (const J of N) {
        const ye = J.wallet === A ? "this player" : e.who(J.wallet);
        if (J.songs === void 0) {
          E.append(gt("p", `${ye}: checking…`, "ppp-mute"));
          continue;
        }
        if (J.songs === null) {
          E.append(gt("p", `${ye}: unavailable right now (its songs are not offered)`, "ppp-warn"));
          continue;
        }
        if (!J.songs.length) continue;
        const Pe = gt("p", "");
        Pe.append(gt("strong", ye), ` · ${J.songs.length} song${J.songs.length === 1 ? "" : "s"}`), E.append(Pe);
        const Ue = gt("div", "", "ppp-compile-songs");
        for (const $ of J.songs) {
          const P = n.indexOf($.id), ce = gt("button", "", "ppp-compile-song" + (P >= 0 ? " is-on" : ""));
          ce.type = "button", ce.append(gt("i", P >= 0 ? String(P + 1) : "+"), gt("b", $.title || "Song"), gt("span", `${$.artist ? $.artist + " · " : ""}#${$.id}`)), ce.onclick = () => {
            const Ie = n.indexOf($.id);
            if (Ie >= 0) n.splice(Ie, 1);
            else if (n.length >= zc) {
              i = `An album holds up to ${zc} songs.`, e.changed();
              return;
            } else n.push($.id);
            i = "", e.changed();
          }, Ue.append(ce);
        }
        E.append(Ue);
      }
      N.every((J) => J.songs !== void 0) && !N.some((J) => {
        var ye;
        return (ye = J.songs) == null ? void 0 : ye.length;
      }) && E.append(gt("p", "No songs found in your wallets yet.", "ppp-mute")), i && E.append(gt("p", i, "ppp-warn"));
      const q = So(n.length ? `Next · ${n.length} song${n.length === 1 ? "" : "s"}` : "Next", () => {
        t = "name", i = "", e.changed();
      }, "primary");
      return q.disabled = !n.length, E.append(re(q, R(), So("Look again", () => e.readSongs()))), E;
    }
    if (t === "name") {
      E.append(gt("p", "Name it", "ppp-walk-title"));
      const q = (ye, Pe, Ue = "") => {
        const $ = gt("label", "", "ppp-compile-field");
        return $.append(gt("span", ye), Pe), Ue && $.append(gt("small", Ue, "ppp-mute")), $;
      };
      E.append(
        q("Title", g("title", "e.g. From the collection", "Album title", 60, () => r, (ye) => {
          r = ye;
        })),
        q("By", g("by", "Your name", "Shown under the title", 80, () => s, (ye) => {
          s = ye;
        }), "Shown under the title."),
        q("Cover (optional)", g("cover", "#1234", "Cover inscription number", 10, () => o, (ye) => {
          o = ye;
        }), "An image’s number. Left empty, the first song’s artwork fronts it.")
      );
      const J = gt("ol", "", "ppp-compile-order");
      for (const ye of n) {
        const Pe = M(ye);
        J.append(gt("li", `${(Pe == null ? void 0 : Pe.title) || "Song"} · #${ye}`));
      }
      return E.append(gt("p", "In this order:", "ppp-mute"), J), i && E.append(gt("p", i, "ppp-warn")), E.append(re(
        So("Next", () => {
          if (!r.trim()) {
            i = "Give it a title.", e.changed();
            return;
          }
          if (o.trim() && !/^#?\d{1,9}$/.test(o.trim())) {
            i = "A cover is an inscription number, like #1234. Or leave it empty.", e.changed();
            return;
          }
          t = "sign", i = "", e.changed();
        }, "primary"),
        So("Back", () => {
          t = "pick", i = "", e.changed();
        }),
        R()
      )), E;
    }
    if (t === "sign") {
      E.append(gt("p", "Confirm in your player", "ppp-walk-title"));
      const q = gt("p", "");
      q.append(gt("strong", `“${r.trim()}”`), `${s.trim() ? " · " + s.trim() : ""} · ${n.length} song${n.length === 1 ? "" : "s"}`), E.append(
        q,
        gt("p", "Tap “Make the album”, then confirm in your player’s box (it lights up). No Xverse or Leather needed: the wallets you joined already agreed to this.", "ppp-mute"),
        gt("p", "Listeners can add it to their player. Each play pays whichever of your wallets holds that song. It is free to add for now.", "ppp-mute")
      ), i && E.append(gt("p", i, "ppp-warn"));
      const J = So(a ? "Confirm in the box…" : "Make the album", () => void L(A, N ?? []), "primary");
      J.disabled = a || e.busy();
      const ye = So("Show me the box", () => e.showBox());
      return E.append(re(J, ...a ? [ye] : [So("Back", () => {
        t = "name", i = "", e.changed();
      })], R())), E;
    }
    const b = u;
    E.append(
      gt("p", `${b.existing ? "It was made already" : "Made"}: “${b.title}”`, "ppp-walk-title"),
      gt("p", "Share its link. Anyone who opens it can add it to their player.", "ppp-mute")
    );
    const _ = e.link(b.id), W = gt("a", _, "ppp-addr-full");
    W.href = _, W.target = "_blank", W.rel = "noopener", E.append(W);
    const z = So(d ? "Copied ✓" : "Copy link", () => {
      e.copy(_).then((q) => {
        d = q, e.changed();
      });
    }, "primary");
    return E.append(re(z, So("Make another", k), R())), E;
  }
  function D(A) {
    const E = e.player();
    if (!E.root) return null;
    if (!A) return [];
    const N = E.root;
    if (!E.unlocked) return [gt("p", "Unlock your player first.", "ppp-warn")];
    if (!E.canSign) return [gt("p", "The listening wallet box needs an update before it can make albums. Try again shortly.", "ppp-warn")];
    if (t) return [U(N)];
    w(N);
    const X = [
      gt("p", "Put songs from all your wallets together as one album: the player, your linked wallet and every wallet under it. Sell it as an edition in the shop, or share it free. Your player signs it alone, so it works on your phone too.", "ppp-mute")
    ], re = So("♫ Make an album", k, "primary ppp-umbrella-add");
    if (re.disabled = e.busy(), X.push(re), (f == null ? void 0 : f.for) === N && f.list.length) {
      X.push(gt("p", "Albums made from your wallets", "ppp-cyan"));
      for (const R of f.list) {
        const M = gt("p", ""), b = gt("a", R.title);
        b.href = e.link(R.id), b.target = "_blank", b.rel = "noopener", M.append(b, gt("span", ` · ${R.tracks.length} song${R.tracks.length === 1 ? "" : "s"}`, "ppp-mute")), X.push(M);
      }
    }
    return X;
  }
  return { body: D, walking: () => t !== null };
}
const De = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, nr = (e, t, n, r) => {
  const s = De("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, WB = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, ou = (e) => String(e).padStart(2, "0"), lw = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), JB = (e) => e <= 8 ? 1 : 2;
function ZB(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const uw = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, QB = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Tf = (e, t, n) => Math.min(n, Math.max(t, e)), e_ = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, su = (e) => Math.cos(e * Math.PI / 180) > 0;
function V2(e) {
  const t = e.layout === "shop", n = De("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", a = !1, u = "", d = !1;
  const f = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let l = f(), g = f(), w = 0, k = 0, S = null;
  function L() {
    if (!S) return;
    const v = l, { body: F, zoom: se, faces: xe } = S;
    if (se.style.transform = `translate(${v.panX.toFixed(1)}px, ${v.panY.toFixed(1)}px) scale(${v.zoom.toFixed(3)})`, S.cd) {
      F.style.transformOrigin = `${(50 - 50 * v.lid).toFixed(2)}% 50%`, F.style.transform = `translateX(${(v.shift * 100).toFixed(2)}%) rotateX(${v.pitch.toFixed(2)}deg) rotateY(${v.yaw.toFixed(2)}deg)`;
      const be = -178 * v.lid;
      xe.lid && (xe.lid.style.transform = `translateZ(6px) rotateY(${be.toFixed(2)}deg)`);
      const H = su(v.yaw), ie = su(v.yaw + be);
      U(xe.tray, H), U(xe.rear, !H), U(xe.out, ie && (v.lid > 0.02 || H)), U(xe.in, !ie && v.lid > 0.02);
    } else {
      F.style.transform = `rotateX(${v.pitch.toFixed(2)}deg) rotateY(${v.yaw.toFixed(2)}deg)`;
      const be = su(v.yaw);
      U(xe.front, be), U(xe.back, !be), xe.rec && (xe.rec.style.transform = `translateX(${(v.rec * 100).toFixed(2)}%) translateZ(0)`), xe.wrap && (xe.wrap.style.transform = `translateX(${(-40 * Math.max(0, v.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const U = (v, F) => {
    if (!v) return;
    const se = F ? "" : "hidden";
    v.style.visibility !== se && (v.style.visibility = se);
  };
  function D(v) {
    w = 0;
    const F = k ? Math.min(0.05, (v - k) / 1e3) : 1 / 60;
    k = v;
    const se = QB() ? 1 : 1 - Math.exp(-F * 9);
    let xe = !1;
    for (const be of Object.keys(l)) {
      const H = g[be] - l[be];
      Math.abs(H) < (be === "zoom" || be === "lid" || be === "rec" || be === "shift" ? 1e-3 : 0.05) ? l[be] = g[be] : (l[be] += H * se, xe = !0);
    }
    L(), xe ? w = requestAnimationFrame(D) : k = 0;
  }
  const A = () => {
    w || (k = 0, w = requestAnimationFrame(D));
  }, E = () => {
    l = { ...g }, L();
  };
  function N(v) {
    const F = /* @__PURE__ */ new Map();
    let se = null, xe = !1, be = 0;
    const H = () => {
      const [V, oe] = [...F.values()];
      return V && oe ? Math.hypot(V.x - oe.x, V.y - oe.y) : 0;
    }, ie = () => {
      const [V] = [...F.values()];
      se = { x: V.x, y: V.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: H(), zoom: g.zoom };
    };
    v.addEventListener("pointerdown", (V) => {
      F.set(V.pointerId, { x: V.clientX, y: V.clientY }), F.size === 1 && (xe = !1), ie();
    }), v.addEventListener("pointermove", (V) => {
      if (!F.has(V.pointerId) || !se) return;
      if (F.set(V.pointerId, { x: V.clientX, y: V.clientY }), F.size >= 2) {
        const nt = H();
        se.dist > 0 && (g.zoom = Tf(se.zoom * (nt / se.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), xe = !0, E());
        return;
      }
      const oe = V.clientX - se.x, he = V.clientY - se.y;
      if (!(!xe && Math.hypot(oe, he) < 6)) {
        if (!xe) {
          xe = !0;
          try {
            v.setPointerCapture(V.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = se.panX + oe, g.panY = se.panY + he) : (g.yaw = se.yaw + oe * 0.6, V.pointerType === "mouse" && (g.pitch = Tf(se.pitch - he * 0.3, -35, 35))), E();
      }
    });
    const ue = (V) => {
      if (F.delete(V.pointerId), F.size) {
        ie();
        return;
      }
      if (se = null, xe) {
        re();
        return;
      }
      if (V.pointerType !== "mouse") {
        const oe = Date.now();
        oe - be < 320 ? (X(g.zoom > 1.02 ? 1 : 2.2), be = 0, xe = !0) : be = oe;
      }
    };
    v.addEventListener("pointerup", ue), v.addEventListener("pointercancel", ue), v.addEventListener("click", (V) => {
      xe && (V.stopPropagation(), V.preventDefault(), xe = !1);
    }, !0), v.addEventListener("dblclick", (V) => {
      V.preventDefault(), X(g.zoom > 1.02 ? 1 : 2.2);
    }), v.addEventListener("wheel", (V) => {
      V.ctrlKey && (V.preventDefault(), g.zoom = Tf(g.zoom * Math.exp(-V.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), E());
    }, { passive: !1 });
  }
  function X(v) {
    g.zoom = v, v === 1 && (g.panX = 0, g.panY = 0), A();
  }
  function re() {
    const v = b();
    if (!v) return;
    const F = !su(g.yaw);
    F && o !== "back" ? (o = "back", Ne(v)) : !F && o === "back" && (o = "front", Ne(v));
  }
  const R = (v, F, se) => (F ? v.style.backgroundImage = `url("${F.replace(/"/g, "%22")}")` : v.style.backgroundColor = `hsl(${WB(se)} 45% 32%)`, v), M = (v, F) => R(De("span", F), e.art(v), v.id), b = () => s ? e.albums().find((v) => v.key === s) : void 0;
  function _(v) {
    const F = nr(`rk-sp${v.playing ? " is-on" : ""}${s === v.key ? " is-out" : ""}`, "", () => q(v.key), `${v.title}${v.by ? ", " + v.by : ""}${v.playing ? ", playing now" : ""}`), se = De("span", "rk-sp-band");
    return se.append(De("span", "rk-sp-t", v.title), ...v.by ? [De("span", "rk-sp-b", v.by)] : []), F.append(M(v, "rk-sp-art"), se), F.setAttribute("aria-expanded", String(s === v.key)), F;
  }
  function W(v) {
    const F = nr(`rk-lp${v.playing ? " is-on" : ""}${s === v.key ? " is-out" : ""}`, "", () => q(v.key), `${v.title}${v.by ? ", " + v.by : ""}, vinyl${v.playing ? ", playing now" : ""}`);
    return F.append(M(v, "rk-lp-art")), F.setAttribute("aria-expanded", String(s === v.key)), F;
  }
  function z(v) {
    const F = nr(
      `rk-fc rk-fc--${v.format}${v.playing ? " is-on" : ""}${s === v.key ? " is-out" : ""}`,
      "",
      () => q(v.key),
      [v.title, v.by, v.format === "vinyl" ? "vinyl" : "CD", v.tag, v.badge].filter(Boolean).join(", ")
    ), se = M(v, "rk-fc-art");
    return v.badge && se.append(De("span", "rk-fc-badge", v.badge)), F.append(se, De("b", "rk-fc-t", v.title), ...v.by ? [De("span", "rk-fc-b", v.by)] : [], ...v.tag ? [De("span", "rk-fc-tag", v.tag)] : [], ...v.mark ? [De("span", "rk-fc-mark", v.mark)] : []), F.setAttribute("aria-haspopup", "dialog"), F;
  }
  function q(v) {
    if (v === null || s === v) {
      s = null, ke(!0);
      return;
    }
    s = v, o = "front", a = !1, d = !0, l = f(), g = f(), ke(!0), requestAnimationFrame(t ? () => {
      var F;
      return (F = n.querySelector(".rk-out .rk-close")) == null ? void 0 : F.focus({ preventScroll: !0 });
    } : () => {
      var F;
      return (F = n.querySelector(".rk-out")) == null ? void 0 : F.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function J(v, F) {
    const se = De("div", `rk-rear ${F}`);
    se.append(De("b", "rk-rear-t", v.title), De("span", "rk-rear-b", [v.by, `${v.songs.length} ${v.songs.length === 1 ? "song" : "songs"}`, v.copy].filter(Boolean).join(" · ")));
    const xe = De("ol", "rk-songs"), be = JB(v.songs.length);
    xe.style.setProperty("--cols", String(be)), xe.style.setProperty("--rows", String(Math.ceil(v.songs.length / be))), v.songs.forEach((ue, V) => {
      const oe = De("li"), he = nr("rk-song", "", () => e.play(v, ue.id), `Play ${ue.title}`);
      he.dataset.song = String(ue.id), he.append(De("span", "rk-n", ou(V + 1)), De("span", "rk-st", ue.title)), oe.append(he), xe.append(oe);
    });
    const H = De("div", "rk-rear-f"), ie = De("span", "rk-bars");
    ie.setAttribute("aria-hidden", "true");
    for (const ue of ZB(v.id)) {
      const V = De("i");
      V.style.width = `${ue}px`, ie.append(V);
    }
    return H.append(De("span", "rk-mark", v.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), ie), se.append(xe, H), se;
  }
  function ye(v) {
    const F = nr("rk-cdisc", "", () => e.play(v), `Play ${v.title}`), se = R(De("span", "rk-cdisc-face"), e.art(v), v.id);
    return se.append(De("b", "rk-cdisc-t", v.title), De("span", "rk-cdisc-b", v.by), De("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), De("span", "rk-hub")), F.append(se), F;
  }
  function Pe(v) {
    const F = De("div", "rk-book"), se = De("div", "rk-book-h");
    se.append(De("b", "", v.title), De("span", "", v.by));
    const xe = De("div", "rk-tiles");
    return xe.style.setProperty("--cols", String(lw(v.songs.length))), xe.style.setProperty("--rows", String(Math.ceil(v.songs.length / lw(v.songs.length)))), v.songs.forEach((be, H) => {
      const ie = nr("rk-tile", "", () => e.play(v, be.id), `Play ${be.title}`);
      ie.dataset.song = String(be.id);
      const ue = De("span", "rk-tile-art"), V = e.songArt(be.id);
      V ? R(ue, V, v.id) : (R(ue, e.art(v), v.id), ue.append(De("span", "rk-tile-no", ou(H + 1)))), ue.append(De("span", "rk-tile-now", "▶ PLAYING")), ie.append(ue, De("span", "rk-tile-t", `${ou(H + 1)} · ${be.title}`)), xe.append(ie);
    }), F.append(se, xe), F;
  }
  function Ue(v) {
    const F = De("div", "rk-stage rk-cdstage"), se = De("div", "rk-zoom"), xe = De("div", "rk-case"), be = De("div", "rk-face rk-tray");
    be.append(ye(v));
    const H = J(v, "rk-face rk-cd-rear"), ie = De("div", "rk-lid"), ue = De("div", "rk-face rk-lid-out");
    ue.append(M(v, "rk-front-art"), De("span", "rk-hinge")), v.copy && ue.append(De("span", "rk-sticker", `${v.copy} · CD`)), ue.addEventListener("click", () => Ie(v, "open"));
    const V = De("div", "rk-face rk-lid-in");
    return V.append(Pe(v)), ie.append(ue, V), xe.append(be, H, ie), se.append(xe), F.append(se), N(F), S = { stage: F, zoom: se, body: xe, faces: { tray: be, rear: H, lid: ie, out: ue, in: V }, cd: !0 }, F;
  }
  function $(v) {
    const F = De("div", "rk-stage rk-lpstage"), se = De("div", "rk-zoom"), xe = De("div", "rk-lpwrap"), be = De("div", "rk-jacket"), H = nr("rk-rec", "", () => e.play(v), `Play ${v.title}`), ie = De("span", "rk-rec-spin");
    ie.append(R(De("span", "rk-rec-label"), e.art(v), v.id), De("span", "rk-rec-hole")), H.append(ie);
    const ue = De("div", "rk-face rk-jk-front");
    ue.append(M(v, "rk-front-art")), v.copy && ue.append(De("span", "rk-sticker", `${v.copy} · Vinyl`)), ue.addEventListener("click", () => Ie(v, o === "out" ? "front" : "out"));
    const V = J(v, "rk-face rk-jk-back");
    return be.append(H, ue, V), xe.append(be), se.append(xe), F.append(se), N(F), S = { stage: F, zoom: se, body: be, faces: { front: ue, back: V, rec: H, wrap: xe }, cd: !1 }, F;
  }
  function P(v) {
    const F = De("div", "rk-acts"), se = v.format === "cd", xe = [nr("rk-play", v.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(v))];
    v.playing && xe.push(nr("rk-btn", "Back to the radio", () => e.stop(v)));
    const be = nr("rk-btn", o === "back" ? "Front" : "Turn over", () => Ie(v, o === "back" ? "front" : "back"));
    if (se ? xe.push(nr("rk-btn", o === "open" ? "Close case" : "Open case", () => Ie(v, o === "open" ? "front" : "open")), be) : xe.push(nr("rk-btn", o === "out" ? "Record back in" : "Take record out", () => Ie(v, o === "out" ? "front" : "out")), be), !t) {
      const V = nr("rk-btn", "Put away", () => {
        s = null, e.archive(v, !0), ke(!0);
      });
      V.disabled = e.busy(), xe.push(V);
    }
    F.append(...xe);
    const H = [];
    if (se && o === "open") {
      const V = De("div", "rk-parts");
      V.setAttribute("role", "group"), V.setAttribute("aria-label", "What to look at");
      const oe = [["book", "Booklet"], ["disc", "Disc"], ...uw() ? [["both", "Both"]] : []];
      for (const [he, nt] of oe) {
        const it = nr("rk-part", nt, () => {
          i = he, ce(), Ne(v);
        });
        it.setAttribute("aria-pressed", String(i === he)), V.append(it);
      }
      H.push(V);
    }
    H.push(F, De("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const ie = se ? o === "open" : o === "out", ue = v.songs.filter((V) => {
      var oe;
      return (oe = v.songNotes) == null ? void 0 : oe[V.id];
    });
    if (ie && (v.liner || ue.length)) {
      const V = De("div", "rk-words");
      if (V.append(De("h4", "rk-words-h", se ? "In the booklet" : "On the inner sleeve")), v.liner) for (const oe of v.liner.split(/\n{2,}/)) V.append(De("p", "rk-liner", oe));
      if (ue.length) {
        const oe = De("ol", "rk-snotes");
        for (const he of ue) {
          const nt = De("li");
          nt.dataset.song = String(he.id), nt.append(De("b", "", `${ou(v.songs.indexOf(he) + 1)} · ${he.title}`), De("p", "", v.songNotes[he.id])), oe.append(nt);
        }
        V.append(oe);
      }
      H.push(V);
    }
    return H;
  }
  function ce() {
    const v = b();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = e_(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (v == null ? void 0 : v.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, A();
  }
  function Ie(v, F) {
    F === "open" && o !== "open" && (i = uw() ? "both" : "book"), o = F, ce(), Ne(v);
  }
  function Ne(v, F) {
    const se = n.querySelector(".rk-out");
    if (!se) return;
    se.dataset.view = o, se.dataset.part = i, se.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((be) => be.remove());
    const xe = se.querySelector(".rk-detail") ?? se.querySelector(".rk-close");
    for (const be of P(v)) se.insertBefore(be, xe);
    Xt();
  }
  function et(v) {
    var xe;
    const F = De("div", `rk-out rk-${v.format}${d ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    d = !1, F.dataset.view = o, F.dataset.part = i, t && (F.setAttribute("role", "dialog"), F.setAttribute("aria-modal", "true"), F.setAttribute("aria-label", v.title));
    const se = (xe = e.detail) == null ? void 0 : xe.call(e, v);
    return se && se.classList.add("rk-detail"), F.append(
      v.format === "cd" ? Ue(v) : $(v),
      ...P(v),
      ...se ? [se] : [],
      nr("rk-close", "✕", () => {
        s = null, ke(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && F.addEventListener("keydown", (be) => {
      be.key === "Escape" && (s = null, ke(!0));
    }), F;
  }
  function Xt() {
    const v = e.now(), F = b(), se = !!(F != null && F.playing) && v.playing;
    n.querySelectorAll("[data-song]").forEach((xe) => xe.classList.toggle("is-now", !!(F != null && F.playing) && Number(xe.dataset.song) === v.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((xe) => xe.classList.toggle("is-spin", se));
  }
  function tt(v) {
    const F = De("div", "rk-arc");
    if (!v.length)
      return F.append(De("p", "rk-mute", "Nothing put away.")), F;
    for (const se of v) {
      const xe = De("div", "rk-arc-row"), be = De("span", "rk-arc-t");
      be.append(De("b", "", se.title), De("small", "", [se.by, se.format === "vinyl" ? "Vinyl" : "", se.copy].filter(Boolean).join(" · "))), xe.append(M(se, "rk-arc-art"), be, nr("rk-btn", "Back on the rack", () => e.archive(se, !1))), se.removable && xe.append(nr("rk-btn rk-rm", "Remove", () => e.remove(se), `Remove ${se.title} from your player`));
      for (const H of xe.querySelectorAll("button")) H.disabled = e.busy();
      F.append(xe);
    }
    return F.append(De("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), F;
  }
  function ke(v = !1) {
    var ht, Ee, Ye, He, Tt;
    const F = e.albums(), se = s ? F.find((We) => We.key === s) : void 0, xe = JSON.stringify([F.map((We) => [We.key, We.archived, We.playing, We.copy, We.format, We.tag, We.badge, We.mark, !!We.liner, We.songNotes ? Object.keys(We.songNotes).length : 0, !!e.art(We)]), s, se == null ? void 0 : se.songs.map((We) => !!e.songArt(We.id)), a, e.note(), e.busy(), F.length ? "" : ((ht = e.empty) == null ? void 0 : ht.call(e)) ?? ""]), be = ((Ee = e.stamp) == null ? void 0 : Ee.call(e)) ?? "";
    if (!v && xe === u) {
      if (be !== r && se) {
        r = be;
        const We = n.querySelector(".rk-out .rk-detail"), B = (Ye = e.detail) == null ? void 0 : Ye.call(e, se);
        B && B.classList.add("rk-detail"), We && B ? We.replaceWith(B) : We ? We.remove() : B && ((He = n.querySelector(".rk-out .rk-close")) == null || He.before(B));
      }
      Xt();
      return;
    }
    u = xe, r = be;
    const H = F.filter((We) => !We.archived), ie = F.filter((We) => We.archived);
    s && !H.some((We) => We.key === s) && (s = null), w && (cancelAnimationFrame(w), w = 0), S = null;
    const ue = [], V = De("div", "rk-head"), oe = e.heading === void 0 ? "Your albums" : e.heading;
    if (oe && V.append(De("h3", "rk-h", oe)), !t && (ie.length || a)) {
      const We = nr("rk-arc-btn", `Archived (${ie.length})`, () => {
        a = !a, s = null, ke(!0);
      });
      We.setAttribute("aria-expanded", String(a)), V.append(We);
    }
    V.childElementCount && ue.push(V);
    const he = e.note();
    he && ue.push(De("p", "rk-warn", he)), a && ue.push(tt(ie));
    const nt = H.filter((We) => We.format === "cd"), it = H.filter((We) => We.format === "vinyl");
    H.length || ue.push(De("p", "rk-mute", ((Tt = e.empty) == null ? void 0 : Tt.call(e)) ?? (ie.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const Ae = (We, B, O, ae) => {
      if (!B.length) return;
      const de = De("div", `rk-shelf ${ae}`);
      de.setAttribute("role", "list"), de.setAttribute("aria-label", We);
      for (const at of B) {
        const _e = O(at);
        _e.setAttribute("role", "listitem"), de.append(_e);
      }
      ue.push(De("p", "rk-lab", `${We} · ${B.length.toLocaleString()}`), de);
      const Ce = B.find((at) => at.key === s);
      Ce && ue.push(et(Ce));
    };
    t ? (Ae("CDs", nt, z, "rk-faces"), Ae("Vinyl", it, z, "rk-faces rk-faces--lp")) : (Ae("CDs", nt, _, "rk-cds"), Ae("Vinyl", it, W, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const Fe = [...n.querySelectorAll(".rk-shelf")].map((We) => We.scrollLeft);
    n.replaceChildren(...ue), [...n.querySelectorAll(".rk-shelf")].forEach((We, B) => {
      Fe[B] && (We.scrollLeft = Fe[B]);
    }), S && (L(), JSON.stringify(l) !== JSON.stringify(g) && A()), Xt();
  }
  function ne() {
    return !t && !e.albums().length ? null : (ke(), n);
  }
  return { render: ne, takeOut: (v) => q(v), current: () => s };
}
const dw = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], fw = "xtrata.radio.shop.format.v1", hw = "xtrata.radio.shop.human.v1", t_ = 6e4, n_ = { single: "Single", ep: "EP", album: "Album" }, Kt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, pw = (e) => Number.isSafeInteger(e) && e >= 0;
function r_(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !pw(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(pw) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const o_ = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), s_ = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, gw = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${Xr(e.edition.terms.price)} STX`, yw = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function i_(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function a_(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(fw) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(hw) === "1", a = (() => {
    try {
      const $ = new URLSearchParams(location.search), P = $.get("release");
      return P && $.get("buy") === "1" ? P : null;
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
        const $ = await e.json("/radio/release/shop");
        if (!Array.isArray($ == null ? void 0 : $.editions)) throw new Error("unreadable");
        t = { items: $.editions.map(r_).filter((P) => !!P && o_(P)), at: Date.now(), error: "" };
      } catch {
        t = { items: t.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, e.changed();
      }
    }
  }
  const l = ($) => {
    var P;
    return [$.title, $.subtitle, e.who($.artist), ((P = $.edition.content.notes) == null ? void 0 : P.genre) ?? "", $.edition.name].join(" ").toLowerCase();
  }, g = () => {
    const $ = t.items ?? [], P = s.trim().toLowerCase();
    return i_($.filter((ce) => ce.edition.content.format === r && (!i || !!ce.edition.human) && (!P || P.split(/\s+/).every((Ie) => l(ce).includes(Ie)))), o);
  }, w = ($) => {
    if (e.owned($.id) !== void 0) return "In your rack";
    if ($.edition.soldOut) return "Sold out";
    if ($.edition.terms.status === "paused") return "Not on sale";
    if ($.edition.remaining <= 5) return $.edition.remaining === 0 ? "Being bought" : `${$.edition.remaining} left`;
  }, k = ($) => {
    var Ie, Ne;
    const P = e.owned($.id), ce = $.edition.content.size;
    return {
      key: "e:" + $.id,
      id: $.id,
      title: $.title,
      by: $.subtitle || e.who($.artist),
      format: $.edition.content.format,
      songs: Ur($).map((et) => ({ id: et.id, title: et.title || `#${et.id}` })),
      ...typeof P == "number" ? { copy: `No. ${P} of ${ce.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing($),
      tag: gw($) + (yw($) > 0n ? " · plays incl." : ""),
      ...w($) ? { badge: w($) } : {},
      ...$.edition.human ? { mark: "Human made" } : {},
      ...(Ie = $.edition.content.notes) != null && Ie.liner ? { liner: $.edition.content.notes.liner } : {},
      ...(Ne = $.edition.content.songNotes) != null && Ne.length ? { songNotes: Object.fromEntries($.edition.content.songNotes.map((et) => [et.id, et.note])) } : {}
    };
  }, S = () => (u.clear(), g().map(($) => (u.set("e:" + $.id, $), k($))));
  function L($) {
    var ne, fe;
    const P = u.get($.key);
    if (!P) return null;
    const ce = P.edition, Ie = ce.content.size, Ne = Kt("div", "", "shp-deal");
    if (Ne.append(Kt("p", [ce.name, ce.content.format === "vinyl" ? "Vinyl" : "CD", n_[ce.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Ne.append(Kt("h3", P.title, "shp-t")), Ne.append(Kt("p", `Released by ${P.subtitle ? `${P.subtitle} · ` : ""}${e.who(P.artist)}`, "shp-by")), ce.human) {
      const te = Kt("details", "", "shp-human"), v = ce.human.how === "declared" && ce.human.at ? ` · declared later, ${new Date(ce.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      te.append(Kt("summary", `✋ Human made${v}`), Kt("p", `Declared and signed by the artist. ${ce.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Ne.append(te);
    }
    const et = Kt("p", "", "shp-price");
    et.append(Kt("b", gw(P))), yw(P) > 0n && et.append(Kt("span", ` + about ${(ce.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Ne.append(et);
    const Xt = ce.soldOut ? `Sold out · all ${Ie.toLocaleString()} copies have gone` : `${ce.sold.toLocaleString()} of ${Ie.toLocaleString()} sold · ${ce.remaining.toLocaleString()} left${ce.reserved ? ` (${ce.reserved.toLocaleString()} being paid for)` : ""}`;
    Ne.append(Kt("p", Xt, ce.soldOut ? "shp-count is-out" : "shp-count"));
    const tt = e.owned(P.id);
    if (ce.terms.status === "paused" && tt === void 0) Ne.append(Kt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (tt !== void 0 || s_(P)) {
      const te = Kt("div", "", "shp-buy");
      te.append(...e.buyBox(P)), Ne.append(te);
    }
    const ke = ce.content.notes ?? {};
    if ((ne = ce.shopNote) != null && ne.text) {
      const te = Kt("div", "", "shp-words shp-note");
      te.append(Kt("h4", "From the artist"), ...ce.shopNote.text.split(/\n{2,}/).map((v) => Kt("p", v))), Ne.append(te);
    }
    if (ke.genre && Ne.append(Kt("p", ke.genre, "shp-genre")), ke.description) {
      const te = Kt("div", "", "shp-words");
      te.append(Kt("h4", "About it"), ...ke.description.split(/\n{2,}/).map((v) => Kt("p", v))), Ne.append(te);
    }
    if (ke.credits) {
      const te = Kt("div", "", "shp-words");
      te.append(Kt("h4", "Credits"), ...ke.credits.split(/\n+/).map((v) => Kt("p", v))), Ne.append(te);
    }
    return (ke.liner || (fe = ce.content.songNotes) != null && fe.length) && Ne.append(Kt("p", ce.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Ne;
  }
  const U = V2({
    layout: "shop",
    heading: null,
    albums: S,
    art: ($) => {
      const P = u.get($.key);
      return P ? e.coverArt(P) : "";
    },
    songArt: e.songArt,
    now: e.now,
    play: ($, P) => {
      const ce = u.get($.key);
      ce && e.play(ce, P);
    },
    stop: ($) => {
      const P = u.get($.key);
      P && e.stop(P);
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
  }), D = Kt("div", "", "shp"), A = Kt("div", "", "shp-top"), E = Kt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), N = Kt("div", "", "shp-fmt");
  N.setAttribute("role", "tablist"), N.setAttribute("aria-label", "Shelves");
  const X = ($) => {
    const P = Kt("button", "", "shp-fmt-b");
    return P.type = "button", P.setAttribute("role", "tab"), P.dataset.f = $, P.onclick = () => {
      r !== $ && (r = $, e.store.set(fw, $), U.takeOut(null), ye(), e.changed());
    }, P;
  }, re = X("cd"), R = X("vinyl");
  N.append(re, R);
  const M = Kt("div", "", "shp-find"), b = Kt("input");
  b.type = "search", b.placeholder = "Search the shop", b.autocomplete = "off", b.spellcheck = !1, b.setAttribute("aria-label", "Search the shop"), b.oninput = () => {
    s = b.value, U.takeOut(null), e.changed();
  };
  const _ = Kt("select");
  _.setAttribute("aria-label", "Sort");
  for (const [$, P] of dw) {
    const ce = Kt("option", P);
    ce.value = $, _.append(ce);
  }
  _.onchange = () => {
    var $;
    o = (($ = dw.find(([P]) => P === _.value)) == null ? void 0 : $[0]) ?? "new", e.changed();
  };
  const W = Kt("label", "", "shp-hm"), z = Kt("input");
  z.type = "checkbox", z.checked = i, z.onchange = () => {
    i = z.checked, e.store.set(hw, i ? "1" : null), U.takeOut(null), ye(), e.changed();
  }, W.append(z, document.createTextNode(" Human made only")), W.title = "Only editions whose artist declared and signed that the music is human made", M.append(b, _);
  const q = Kt("a", "Walk into the 3D record shop ↗", "shp-walk");
  q.href = e.walkUrl, q.target = "_blank", q.rel = "noopener", A.append(E, N, M, W);
  const J = Kt("div", "", "shp-body");
  D.append(A, J, q);
  function ye() {
    const $ = t.items ?? [], P = (ce) => $.filter((Ie) => Ie.edition.content.format === ce && (!i || !!Ie.edition.human)).length;
    re.textContent = t.items ? `CDs · ${P("cd")}` : "CDs", R.textContent = t.items ? `Vinyl · ${P("vinyl")}` : "Vinyl";
    for (const ce of [re, R]) ce.setAttribute("aria-selected", String(ce.dataset.f === r));
  }
  function Pe($) {
    if (!$) {
      const ce = U.current();
      return ce && (d = ce, U.takeOut(null)), D;
    }
    if (d) {
      const ce = d;
      d = null, (u.has(ce) || g().some((Ie) => "e:" + Ie.id === ce)) && (U.render(), U.takeOut(ce));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : t_) && f(), a && t.items) {
      const ce = t.items.find((Ie) => Ie.id === a);
      if (a = null, ce) {
        r = ce.edition.content.format, s = "", b.value = "", ye();
        const Ie = U.render();
        Ie && J.firstChild !== Ie && J.replaceChildren(Ie), U.takeOut("e:" + ce.id);
      }
    }
    ye();
    const P = U.render();
    return P && J.firstChild !== P && J.replaceChildren(P), D;
  }
  return { render: Pe, wants: () => !!a };
}
const mw = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, c_ = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, l_ = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, ww = { cd: "CD", vinyl: "Vinyl" }, Nf = 1e4, _i = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, Bf = 500, u_ = 1e3, _f = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, Mf = "v1", d_ = {
  "per-song": "Each sale, after the plays share, is split equally by song and paid to whoever holds each song’s master at the time of the sale. A master is for holding, not trading: if any song’s master is listed for sale, sales of this edition pause for everyone until it is back in a wallet, and no share is paid while it is listed."
}, f_ = 10000n, h_ = (e) => Number(e / Gn(fo)), we = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, kn = (e, t, n, r) => {
  const s = we("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, p_ = 5 * 6e4, iu = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), g_ = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", bw = { single: "Single", ep: "EP", album: "Album" }, Mi = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, au = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= S2 && r <= x2 ? r.toString() : null;
}, Sw = (e) => e === "0" ? "" : Mi(e).replace(/ STX$/, ""), Pf = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= f_ ? r.toString() : null;
}, ni = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, y_ = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Hf = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), Of = (e) => `about ${h_(BigInt(e)).toLocaleString()} plays`;
function m_(e, t) {
  let n, r = null, s = null, o = null, i = !1, a = !1, u = !1, d = !1, f = "", l = [];
  const g = (H) => {
    var ie;
    return (((ie = t.others) == null ? void 0 : ie.call(t)) ?? []).filter((ue, V, oe) => ue !== H && oe.indexOf(ue) === V);
  }, w = (H) => {
    var ie;
    return ((ie = t.who) == null ? void 0 : ie.call(t, H)) ?? `${H.slice(0, 6)}…${H.slice(-4)}`;
  }, k = (H) => {
    var ue;
    const ie = (ue = r == null ? void 0 : r.find((V) => V.id === H)) == null ? void 0 : ue.holder;
    return ie && ie !== n ? ie : null;
  };
  let S = null, L = -1 / 0, U = !1, D, A = "closed", E = Hf(), N = null, X = "", re = "", R = "", M = null, b = !1, _ = !1, W = 0, z = "";
  tl(() => {
    r != null && r.length && (W++, xe());
  });
  const q = () => {
    W++, xe();
  }, J = (H) => {
    H !== D && (D = H, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: H } })));
  };
  async function ye(H) {
    var Ae, Fe, ht;
    if (U) return;
    U = !0, _ || (_ = !0, t.json("/radio/release/config").then((Ee) => {
      b = (Ee == null ? void 0 : Ee.playsIncluded) === !0, W++, t.changed();
    }, () => {
      _ = !1;
    }));
    const ie = g(H);
    f = ie.join(",");
    const [ue, V, oe, he, nt] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(H)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(H)}`),
      S ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      A !== "closed" ? Pe(H) : Promise.resolve(null),
      Promise.allSettled(ie.map((Ee) => t.json(`/radio/release/songs?wallet=${encodeURIComponent(Ee)}`)))
    ]);
    if (U = !1, H !== n) return;
    L = t.now();
    const it = (Ee, Ye) => Ee.songs.filter((He) => Number.isSafeInteger(He == null ? void 0 : He.id) && typeof (He == null ? void 0 : He.title) == "string").map((He) => ({ id: He.id, title: He.title, artist: typeof He.artist == "string" ? He.artist : "", holder: Ye }));
    if (ue.status === "fulfilled" && Array.isArray((Ae = ue.value) == null ? void 0 : Ae.songs)) {
      const Ee = it(ue.value, H);
      l = [], nt.status === "fulfilled" && nt.value.forEach((Ye, He) => {
        var Tt;
        if (Ye.status === "fulfilled" && Array.isArray((Tt = Ye.value) == null ? void 0 : Tt.songs))
          for (const We of it(Ye.value, ie[He])) Ee.some((B) => B.id === We.id) || Ee.push(We);
        else l.push(ie[He]);
      }), r = Ee, i = !1;
    } else i = !0;
    if (V.status === "fulfilled" && Array.isArray((Fe = V.value) == null ? void 0 : Fe.releases) ? (s = V.value.releases, a = !1) : a = !0, oe.status === "fulfilled" && oe.value) {
      const Ee = /* @__PURE__ */ new Map();
      for (const Ye of Array.isArray((ht = oe.value) == null ? void 0 : ht.tracks) ? oe.value.tracks : []) {
        const He = Number(Ye == null ? void 0 : Ye.id);
        Number.isSafeInteger(He) && Ee.set(He, { plays: Number.isFinite(Ye == null ? void 0 : Ye.paid_plays) ? Ye.paid_plays : null, likes: Number.isFinite(Ye == null ? void 0 : Ye.onchain_likes) ? Ye.onchain_likes : null });
      }
      S = Ee, u = !1;
    } else oe.status === "rejected" && (u = !0);
    he.status === "fulfilled" && he.value ? (o = he.value, d = !1) : he.status === "rejected" && (d = !0), W++, t.changed();
  }
  async function Pe(H) {
    const ie = async (oe) => {
      const he = await t.json(`/radio/release/images?wallet=${encodeURIComponent(oe)}`);
      if (!Array.isArray(he == null ? void 0 : he.images)) throw new Error("unreadable");
      return he.images.filter((nt) => Number.isSafeInteger(nt));
    }, ue = await ie(H), V = await Promise.allSettled(g(H).map(ie));
    return [.../* @__PURE__ */ new Set([...ue, ...V.flatMap((oe) => oe.status === "fulfilled" ? oe.value : [])])];
  }
  const Ue = () => {
    L = -1 / 0, t.changed();
  }, $ = (H) => /Cancelled in the listening wallet|cancel/i.test((H == null ? void 0 : H.message) ?? "");
  async function P(H, ie) {
    var ue;
    if (!X) {
      if (!t.signEdition) {
        R = "Signing is not available here.", q();
        return;
      }
      X = H, R = "", re = "", q();
      try {
        return await ie();
      } catch (V) {
        R = $(V) ? "Not signed. Nothing changed." : (V == null ? void 0 : V.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        X = "", (ue = t.show) == null || ue.call(t, "masters"), q();
      }
    }
  }
  function ce() {
    const H = E, ie = Number(H.size), ue = H.free ? "0" : au(H.price), V = (Ae) => (R = Ae, q(), null);
    if (!H.tracks.length) return V("Choose at least one song.");
    if (!H.title.trim()) return V("Give it a title.");
    if (H.cover === null) return V("Choose a cover.");
    if (!Number.isSafeInteger(ie) || ie < 1 || ie > Nf) return V(`Copies: 1 to ${Nf.toLocaleString()}.`);
    if (ue === null) return V("A price is free, or 0.1 to 1,000 STX.");
    const oe = b && H.withPlays && ue !== "0" ? Pf(H.plays) : "0";
    if (oe === null || oe !== "0" && BigInt(oe) >= BigInt(ue)) return V("Plays included: at least 0.01 STX, and less than the price.");
    const he = Object.fromEntries(["genre", "description", "credits"].map((Ae) => [Ae, H[Ae].trim()]).filter(([, Ae]) => Ae));
    if (H.liner.trim() && (he.liner = H.liner.trim()), H.liner.trim().length > _i.liner) return V(`Liner notes: up to ${_i.liner.toLocaleString()} characters.`);
    const nt = H.tracks.filter((Ae) => (H.songNotes[Ae] ?? "").trim()).map((Ae) => ({ id: Ae, note: H.songNotes[Ae].trim() }));
    if (nt.some((Ae) => Ae.note.length > Bf)) return V(`A song note: up to ${Bf} characters.`);
    const it = H.tracks.some((Ae) => k(Ae));
    return {
      draft: {
        artist: n,
        title: H.title.trim(),
        format: H.format,
        tracks: H.tracks,
        cover: H.cover,
        explicit: [],
        size: ie,
        notes: he,
        ...nt.length ? { songNotes: nt } : {},
        ...H.human ? { humanMade: Mf } : {},
        ...it ? { payout: "per-song" } : {}
      },
      terms: { price: ue, status: H.start, inShop: H.inShop, ...oe !== "0" ? { plays: oe } : {} }
    };
  }
  async function Ie() {
    const H = ce();
    if (!(!H || X)) {
      X = "Checking your edition…", R = "", q();
      try {
        N = await t.json("/radio/release/edition/prepare", iu({ draft: H.draft })), A = "review";
      } catch (ie) {
        R = (ie == null ? void 0 : ie.message) || "Your edition could not be checked just now.";
      } finally {
        X = "", q();
      }
    }
  }
  async function Ne() {
    var V;
    const H = ce();
    if (!H || !N) return;
    const ie = N.content, ue = await P("Waiting for your player…", async () => {
      var he;
      (he = t.show) == null || he.call(t, "you");
      const oe = await t.signEdition("create", ie, H.terms);
      return X = "Saving your edition…", q(), t.json("/radio/release/edition/create", iu({ content: oe.content, signature: oe.signature, terms: oe.terms, termsSignature: oe.termsSignature }));
    });
    if (!ue) {
      R && /changed since|would now be/.test(R) && (A = "form");
      return;
    }
    re = `Made ✓ ${((V = ue == null ? void 0 : ue.edition) == null ? void 0 : V.label) ?? N.name}. ${H.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, A = "closed", E = Hf(), N = null, Ue();
  }
  async function et(H, ie) {
    var nt, it;
    const ue = H.edition, V = { price: ue.terms.price, status: ue.terms.status, inShop: ue.terms.inShop, ...ue.terms.plays && ue.terms.plays !== "0" ? { plays: ue.terms.plays } : {}, ...ie };
    V.plays === "0" && delete V.plays;
    const oe = await P("Waiting for your player…", async () => {
      var Fe;
      (Fe = t.show) == null || Fe.call(t, "you");
      const Ae = await t.signEdition("terms", ue.content, V);
      return X = "Saving…", q(), t.json("/radio/release/edition/terms", iu({ request: Ae.terms, signature: Ae.termsSignature }));
    });
    if (!oe) return;
    M = null;
    const he = ((it = (nt = oe == null ? void 0 : oe.edition) == null ? void 0 : nt.terms) == null ? void 0 : it.status) ?? V.status;
    re = he === "ended" ? `${ue.label} has ended. No more copies will be sold.` : `Saved ✓ ${ue.label}: ${Mi(V.price)}, ${he === "on-sale" ? "on sale" : "paused"}${V.inShop ? ", in the shop" : ""}.`, Ue();
  }
  async function Xt(H, ie, ue) {
    const V = H.edition;
    if (!t.signStatement) {
      R = "Signing is not available here.", q();
      return;
    }
    await P("Waiting for your player…", async () => {
      var nt;
      (nt = t.show) == null || nt.call(t, "you");
      const he = await t.signStatement(ie, V.content, ue);
      return X = "Saving…", q(), t.json(ie === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", iu({ request: he.request, signature: he.signature }));
    }) && (M = null, re = ie === "human" ? `Declared ✓ ${V.label} is human made, for good.` : ue ? `Saved ✓ The shop note for ${V.label} is up.` : `Saved ✓ The shop note for ${V.label} is gone.`, Ue());
  }
  function tt(H) {
    const ie = we("span", "mst-art"), ue = H ? vo(String(H)) : "";
    if (ue) {
      const V = document.createElement("img");
      V.src = ue, V.alt = "", V.decoding = "async", ie.append(V);
    }
    return ie;
  }
  function ke(H) {
    const ie = we("li", "mst-song"), ue = kn("mst-play", "", () => t.play(H.id));
    ue.setAttribute("aria-label", `Play ${H.title}`);
    const V = we("span", "mst-txt");
    V.append(we("b", "", H.title), we("small", "", [H.artist, `#${H.id}`, H.holder && H.holder !== n ? `in ${w(H.holder)}` : ""].filter(Boolean).join(" · ")));
    const oe = S == null ? void 0 : S.get(H.id), he = we("span", "mst-stats");
    return S && oe ? (he.append(we("span", "", oe.plays === null ? "▶ –" : `▶ ${oe.plays.toLocaleString()}`), we("span", "", oe.likes === null ? "♥ –" : `♥ ${oe.likes.toLocaleString()}`)), he.title = `${oe.plays === null ? "Paid plays unavailable" : ni(oe.plays, "paid play")} · ${oe.likes === null ? "likes unavailable" : ni(oe.likes, "like")}`) : (u || S) && he.append(we("span", "mst-mute", "Plays unavailable")), ue.append(tt(H.id), V, he), ie.append(ue), ie;
  }
  function ne(H) {
    var he;
    const ie = we("li", "mst-rel"), ue = we("span", "mst-txt"), V = H.tracks.length;
    ue.append(we("b", "", H.title), we("small", "", `${g_(V)} · ${ni(V, "song")}`));
    const oe = we("span", "mst-facts");
    return oe.append(we("span", "mst-price", Mi(H.price))), H.price !== "0" && oe.append(we("span", "", `${ni(H.sold, "sold", "sold")}`)), oe.append(we("span", "", `In ${ni(H.added, "player")}`)), ie.append(tt(H.cover ?? ((he = H.tracks[0]) == null ? void 0 : he.id)), ue, oe), ie;
  }
  function fe(H) {
    var Ee, Ye;
    const ie = H.edition, ue = ie.content, V = ie.terms, oe = we("li", "mst-ed");
    oe.dataset.ed = H.id;
    const he = we("div", "mst-rel"), nt = we("span", "mst-txt");
    nt.append(we("b", "", ue.title), we("small", "", `${ie.name} · ${ww[ue.format]} · ${bw[ue.kind]} · ${ni(ue.tracks.length, "song")}`));
    const it = we("span", "mst-facts");
    it.append(we("span", "mst-price", Mi(V.price)), we("span", "", `${ie.sold.toLocaleString()} of ${ue.size.toLocaleString()} sold`));
    const Ae = V.status === "ended" ? y_[V.endedReason ?? "artist"] : V.status === "on-sale" ? V.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (V.plays && V.plays !== "0" && it.append(we("span", "", `+ ${Of(V.plays)}`)), ie.human && it.append(we("span", "mst-human", ie.human.how === "declared" ? "Human made · declared later" : "Human made")), it.append(we("span", `mst-state mst-${V.status}`, Ae)), he.append(tt(ue.cover), nt, it), oe.append(he), (Ee = ie.shopNote) != null && Ee.text && V.status !== "ended" && oe.append(we("p", "mst-note", `Shop note: “${ie.shopNote.text}”`)), V.status === "ended") return oe;
    const Fe = we("div", "mst-acts"), ht = !!X;
    if ((M == null ? void 0 : M.id) === H.id && M.step === "price") {
      const He = we("label", "mst-inline"), Tt = we("input", "mst-in");
      Tt.inputMode = "decimal", Tt.value = M.price, Tt.dataset.k = `price-${H.id}`, Tt.placeholder = "0 = free", Tt.setAttribute("aria-label", "New price in STX (0 for free)"), Tt.oninput = () => {
        M && (M.price = Tt.value);
      }, He.append(Tt, we("span", "mst-unit", "STX"));
      const We = [];
      if (b || V.plays && V.plays !== "0") {
        const B = we("label", "mst-inline"), O = we("input", "mst-in");
        O.inputMode = "decimal", O.value = M.plays, O.dataset.k = `plays-${H.id}`, O.placeholder = "0 = album only", O.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), O.oninput = () => {
          M && (M.plays = O.value);
        }, B.append(we("span", "mst-unit", "of it as plays"), O, we("span", "mst-unit", "STX")), We.push(B);
      }
      Fe.append(He, ...We, kn("mst-go", "Sign new price", () => {
        const B = (M == null ? void 0 : M.price.trim()) ?? "", O = B === "" || B === "0" ? "0" : au(B);
        if (O === null) {
          R = "A price is free (0), or 0.1 to 1,000 STX.", q();
          return;
        }
        const ae = (M == null ? void 0 : M.plays.trim()) ?? "", de = !We.length || ae === "" || ae === "0" || O === "0" ? "0" : Pf(ae);
        if (de === null || de !== "0" && BigInt(de) >= BigInt(O)) {
          R = "Plays included: at least 0.01 STX, and less than the price.", q();
          return;
        }
        et(H, { price: O, plays: de });
      }, `save-${H.id}`), kn("mst-ghost", "Keep it", () => {
        M = null, q();
      }));
    } else if ((M == null ? void 0 : M.id) === H.id && M.step === "human")
      Fe.append(
        we("span", "mst-warn", `Declare it human made, for good? ${_f[Mf]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        kn("mst-go", "Declare human made", () => void Xt(H, "human"), `human-${H.id}`),
        kn("mst-ghost", "Not now", () => {
          M = null, q();
        })
      );
    else if ((M == null ? void 0 : M.id) === H.id && M.step === "note") {
      const He = we("textarea", "mst-in");
      He.maxLength = u_, He.value = M.note ?? "", He.dataset.k = `note-${H.id}`, He.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", He.setAttribute("aria-label", "Shop note"), He.oninput = () => {
        M && (M.note = He.value);
      }, Fe.append(
        He,
        kn("mst-go", (M.note ?? "").trim() || !ie.shopNote ? "Sign note" : "Take the note away", () => void Xt(H, "note", ((M == null ? void 0 : M.note) ?? "").trim()), `note-save-${H.id}`),
        kn("mst-ghost", "Keep it", () => {
          M = null, q();
        })
      );
    } else (M == null ? void 0 : M.id) === H.id && M.step === "end" ? Fe.append(
      we("span", "mst-warn", `End it for good? The ${ie.remaining.toLocaleString()} unsold ${ie.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      kn("mst-danger", "End for good", () => void et(H, { status: "ended" })),
      kn("mst-ghost", "Keep it", () => {
        M = null, q();
      })
    ) : Fe.append(
      kn("mst-ghost", "Change price", () => {
        M = { id: H.id, step: "price", price: Sw(V.price) || "0", plays: V.plays && V.plays !== "0" ? Sw(V.plays) : "0" }, R = "", q();
      }, `price-open-${H.id}`),
      kn("mst-ghost", V.status === "on-sale" ? "Pause" : "Put on sale", () => void et(H, { status: V.status === "on-sale" ? "paused" : "on-sale" })),
      kn("mst-ghost", V.inShop ? "Take out of shop" : "Put in shop", () => void et(H, { inShop: !V.inShop })),
      kn("mst-ghost", (Ye = ie.shopNote) != null && Ye.text ? "Change shop note" : "Add shop note", () => {
        var He;
        M = { id: H.id, step: "note", price: "", plays: "", note: ((He = ie.shopNote) == null ? void 0 : He.text) ?? "" }, R = "", q();
      }, `note-open-${H.id}`),
      ...ie.human ? [] : [kn("mst-ghost", "Declare human made…", () => {
        M = { id: H.id, step: "human", price: "", plays: "" }, R = "", q();
      }, `human-open-${H.id}`)],
      kn("mst-ghost mst-end", "End…", () => {
        M = { id: H.id, step: "end", price: "", plays: "" }, R = "", q();
      })
    );
    for (const He of Fe.querySelectorAll("button")) He.disabled = ht;
    return oe.append(Fe), oe;
  }
  function te(H, ie, ue) {
    const V = we("div", "mst-f"), oe = we("span", "mst-fl", H);
    return V.append(oe, ue), ie && V.append(we("small", "mst-hint", ie)), V;
  }
  function v(H, ie, ue = "", V = !1) {
    const oe = we(V ? "textarea" : "input", "mst-in");
    return oe.maxLength = ie, oe.value = String(E[H]), oe.placeholder = ue, oe.dataset.k = `d-${H}`, oe.oninput = () => {
      E[H] = oe.value;
    }, oe;
  }
  function F(H, ie) {
    const ue = we("div", "mst-seg");
    ue.setAttribute("role", "radiogroup");
    for (const [V, oe] of ie) {
      const he = kn("mst-segb", oe, () => {
        E[H] = V, q();
      }, `d-${H}-${V}`);
      he.setAttribute("role", "radio"), he.setAttribute("aria-checked", String(E[H] === V)), ue.append(he);
    }
    return ue;
  }
  function se() {
    var de, Ce, at, _e;
    const H = we("section", "mst-make");
    if (H.setAttribute("aria-label", "Make an edition"), A === "review" && N) {
      const pe = N.content, Ve = E, je = Ve.free ? "Free" : Mi(au(Ve.price) ?? "x");
      H.append(we("h4", "mst-mh", "Check your edition"));
      const It = we("div", "mst-rel"), on = we("span", "mst-txt");
      on.append(we("b", "", pe.title), we("small", "", `${N.name} · ${ww[pe.format]} · ${bw[pe.kind]}`)), It.append(tt(pe.cover), on);
      const dn = we("ol", "mst-tl");
      for (const le of pe.tracks) {
        const Z = k(le);
        dn.append(we("li", "", `${((de = r == null ? void 0 : r.find((ee) => ee.id === le)) == null ? void 0 : de.title) ?? `#${le}`}${Z ? ` · in ${w(Z)}` : ""}`));
      }
      const I = we("ul", "mst-sum");
      for (const le of [
        `${pe.size.toLocaleString()} ${pe.size === 1 ? "copy" : "copies"}, numbered 1 to ${pe.size.toLocaleString()}. One per player.`,
        (() => {
          const Z = b && Ve.withPlays && !Ve.free ? Pf(Ve.plays) : null, ee = pe.payout ? "split equally by song between the wallets that hold them" : "paid straight to this player";
          return `${je === "Free" ? "Free" : Z ? `${je} each: ${Mi((BigInt(au(Ve.price) ?? "0") - BigInt(Z)).toString())} ${ee}, and ${Mi(Z)} into the buyer's player as ${Of(Z)} of this album` : `${je} each, ${ee}`}. ${Ve.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${Ve.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        pe.art.length ? `Includes ${ni(pe.art.length, "piece")} of artwork this player holds.` : "",
        pe.notes.liner || (Ce = pe.songNotes) != null && Ce.length ? `Printed in it: ${[pe.notes.liner ? "liner notes" : "", (at = pe.songNotes) != null && at.length ? ni(pe.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        pe.humanMade ? `You declare it human made. ${_f[pe.humanMade]}` : "",
        pe.payout ? `Paid per song: ${pe.tracks.filter((Z) => k(Z)).length} of its songs are in your other wallets (${[...new Set(pe.tracks.map(k).filter((Z) => !!Z))].map(w).join(", ")}). ${d_[pe.payout]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) I.append(we("li", "", le));
      H.append(It, dn, I, we("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const Q = we("div", "mst-acts");
      return Q.append(kn("mst-go", "Sign in my player", () => void Ne(), "sign"), kn("mst-ghost", "Back", () => {
        A = "form", N = null, R = "", q();
      })), H.append(Q), H;
    }
    H.append(we("h4", "mst-mh", "New edition"));
    const ie = we("ol", "mst-pick");
    for (const pe of r ?? []) {
      const Ve = E.tracks.indexOf(pe.id), je = kn(`mst-pk${Ve >= 0 ? " on" : ""}`, "", () => {
        E.tracks = Ve >= 0 ? E.tracks.filter((I) => I !== pe.id) : [...E.tracks, pe.id], E.cover !== null && !E.tracks.includes(E.cover) && !(o ?? []).includes(E.cover) && (E.cover = null), E.cover === null && E.tracks.length && !(o ?? []).length && (E.cover = E.tracks[0]), R = "", q();
      }, `pick-${pe.id}`);
      je.setAttribute("aria-pressed", String(Ve >= 0));
      const It = k(pe.id), on = we("span", "mst-pkt", pe.title);
      It && on.append(we("small", "mst-in", ` · in ${w(It)}`)), je.append(we("span", "mst-no", Ve >= 0 ? String(Ve + 1) : "+"), tt(pe.id), on);
      const dn = we("li");
      dn.append(je), ie.append(dn);
    }
    const ue = E.tracks.some((pe) => k(pe));
    H.append(te("Songs", ue ? "Tap them in the order they play. With songs from your other wallets, each sale is split equally by song between the wallets that hold them. Masters are for holding: listing one for sale pauses this edition." : "Tap them in the order they play. Tap again to take one out.", ie)), l.length && H.append(we("p", "mst-warn", `Songs in ${l.map(w).join(", ")} could not be read just now, so they are not offered.`)), H.append(te("Title", "", v("title", 60, "Name of the release"))), H.append(te("Format", "CD and vinyl are separate editions, each numbered on its own.", F("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const V = we("div", "mst-covers"), oe = [.../* @__PURE__ */ new Set([...E.tracks, ...o ?? []])];
    for (const pe of oe) {
      const Ve = kn(`mst-cv${E.cover === pe ? " on" : ""}`, "", () => {
        E.cover = pe, R = "", q();
      }, `cover-${pe}`);
      Ve.setAttribute("aria-pressed", String(E.cover === pe)), Ve.setAttribute("aria-label", E.tracks.includes(pe) ? `Cover: the artwork of song #${pe}` : `Cover: image #${pe}`), Ve.append(tt(pe), we("small", "", `#${pe}`)), V.append(Ve);
    }
    const he = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : oe.length ? "Covers must be held by this player or a wallet under it." : "Choose a song first. Covers must be held by this player or a wallet under it.";
    H.append(te("Cover", he, V));
    const nt = v("size", 5);
    nt.inputMode = "numeric", H.append(te("Copies", `1 to ${Nf.toLocaleString()}. Each copy is numbered. Fixed for good.`, nt));
    const it = we("div", "mst-inline"), Ae = we("label", "mst-check"), Fe = we("input");
    if (Fe.type = "checkbox", Fe.checked = E.free, Fe.dataset.k = "d-free", Fe.onchange = () => {
      E.free = Fe.checked, q();
    }, Ae.append(Fe, document.createTextNode(" Free")), !E.free) {
      const pe = v("price", 12, "1");
      pe.inputMode = "decimal", it.append(pe, we("span", "mst-unit", "STX"));
    }
    if (it.append(Ae), H.append(te("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", it)), b && !E.free) {
      const pe = we("div", "mst-f"), Ve = we("label", "mst-check"), je = we("input");
      if (je.type = "checkbox", je.checked = E.withPlays, je.dataset.k = "d-withPlays", je.onchange = () => {
        E.withPlays = je.checked, q();
      }, Ve.append(je, document.createTextNode(" Include plays with each copy")), pe.append(Ve), E.withPlays) {
        const It = we("div", "mst-inline"), on = v("plays", 12, "0.1");
        on.inputMode = "decimal", It.append(on, we("span", "mst-unit", "STX of each price")), pe.append(It, we("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Of("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else pe.append(we("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      H.append(pe);
    }
    const ht = we("details", "mst-more");
    ht.dataset.k = "d-more", ht.append(
      we("summary", "", "Notes (optional)"),
      te("Genre", "", v("genre", _i.genre, "e.g. Chiptune")),
      te("About it", "", v("description", _i.description, "A few words for the shop", !0)),
      te("Credits", "", v("credits", _i.credits, "Who made it", !0))
    ), (E.genre || E.description || E.credits) && (ht.open = !0), H.append(ht);
    const Ee = we("details", "mst-more");
    Ee.dataset.k = "d-words";
    const Ye = v("liner", _i.liner, E.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    Ye.rows = 6, Ee.append(
      we("summary", "", "Words on the record (optional)"),
      te("Liner notes", `Up to ${_i.liner.toLocaleString()} characters. Paragraphs are kept.`, Ye)
    );
    for (const pe of E.tracks) {
      const Ve = we("textarea", "mst-in");
      Ve.maxLength = Bf, Ve.rows = 2, Ve.value = E.songNotes[pe] ?? "", Ve.dataset.k = `d-sn-${pe}`, Ve.placeholder = "Its story, or a line of its words", Ve.oninput = () => {
        E.songNotes[pe] = Ve.value;
      }, Ee.append(te(`${E.tracks.indexOf(pe) + 1}. ${((_e = r == null ? void 0 : r.find((je) => je.id === pe)) == null ? void 0 : _e.title) ?? `#${pe}`}`, "", Ve));
    }
    E.tracks.length || Ee.append(we("small", "mst-hint", "Choose songs above to add a note to each.")), Ee.append(we("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (E.liner || Object.values(E.songNotes).some((pe) => pe.trim())) && (Ee.open = !0), H.append(Ee);
    const He = we("label", "mst-check"), Tt = we("input");
    Tt.type = "checkbox", Tt.checked = E.human, Tt.dataset.k = "d-human", Tt.onchange = () => {
      E.human = Tt.checked;
    }, He.append(Tt, document.createTextNode(" This music is human made")), H.append(te("Human made", `${_f[Mf]} Signed with the edition, shown in the shop, and fixed for good.`, He));
    const We = we("label", "mst-check"), B = we("input");
    B.type = "checkbox", B.checked = E.inShop, B.dataset.k = "d-shop", B.onchange = () => {
      E.inShop = B.checked;
    }, We.append(B, document.createTextNode(" List it in the Xtrata record shop")), H.append(te("Start", "", F("start", [["on-sale", "On sale"], ["paused", "Paused"]])), We);
    const O = we("div", "mst-acts"), ae = kn("mst-go", "Check edition", () => void Ie(), "check");
    return ae.disabled = !!X, O.append(ae, kn("mst-ghost", "Cancel", () => {
      A = "closed", R = "", q();
    })), H.append(O), H;
  }
  function xe() {
    const H = JSON.stringify([W, n, !!r, i, a, f]);
    if (H === z && e.childElementCount) return;
    z = H;
    const ie = document.activeElement, ue = ie && e.contains(ie) ? ie.dataset.k : void 0, V = ie instanceof HTMLInputElement || ie instanceof HTMLTextAreaElement ? [ie.selectionStart, ie.selectionEnd] : null, oe = [...e.querySelectorAll("details[data-k]")].filter((Ae) => Ae.open).map((Ae) => Ae.dataset.k), he = [];
    if (he.push(we("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const Ae = we("p", "mst-warn", "Your masters could not be read just now. ");
      Ae.append(kn("mst-again", "Try again", Ue)), he.push(Ae);
    } else if (r) {
      const Ae = we("ol", "mst-songs");
      for (const Fe of r) Ae.append(ke(Fe));
      l.length && he.push(we("p", "mst-warn", `Songs in ${l.map(w).join(", ")} could not be read just now.`)), he.push(we("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), Ae);
    }
    if (he.push(we("h3", "mst-h", "Your editions")), X && he.push(we("p", "mst-work", X)), R && he.push(we("p", "mst-warn", R)), re && !X && he.push(we("p", "mst-ok", re)), A !== "closed" && (r != null && r.length)) he.push(se());
    else if (r != null && r.length) {
      const Ae = kn("mst-go mst-new", "Make an edition", () => {
        A = "form", re = "", R = "", (o === null || d) && Pe(n).then((Fe) => {
          o = Fe, d = !1;
        }, () => {
          d = !0;
        }).finally(q), q();
      }, "new");
      t.signEdition || (Ae.disabled = !0), he.push(Ae);
    }
    const nt = (s ?? []).filter((Ae) => Ae.edition), it = (s ?? []).filter((Ae) => !Ae.edition);
    if (a && !s) he.push(we("p", "mst-warn", "Your editions could not be read just now."));
    else if (nt.length) {
      const Ae = we("ol", "mst-eds");
      for (const Fe of nt) Ae.append(fe(Fe));
      he.push(Ae);
    } else s && A === "closed" && he.push(we("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (it.length) {
      const Ae = we("ol", "mst-rels");
      for (const Fe of it) Ae.append(ne(Fe));
      he.push(we("h3", "mst-h", "Earlier releases"), Ae);
    }
    e.replaceChildren(...he);
    for (const Ae of oe) {
      const Fe = e.querySelector(`details[data-k="${Ae}"]`);
      Fe && (Fe.open = !0);
    }
    if (ue) {
      const Ae = e.querySelector(`[data-k="${CSS.escape(ue)}"]`);
      if (Ae == null || Ae.focus(), V && (Ae instanceof HTMLInputElement || Ae instanceof HTMLTextAreaElement))
        try {
          Ae.setSelectionRange(V[0], V[1]);
        } catch {
        }
    }
  }
  function be(H) {
    if (H !== n && (n = H, r = null, s = null, o = null, i = a = d = !1, L = -1 / 0, A = "closed", E = Hf(), N = null, M = null, re = R = "", W++, e.replaceChildren()), !H) {
      J(!1);
      return;
    }
    !U && !X && (t.now() - L > p_ || g(H).join(",") !== f) && ye(H), J(!!(r != null && r.length)), r != null && r.length && xe();
  }
  return { render: be };
}
const w_ = [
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
function b_(e) {
  for (const [t, n] of w_) if (n.test(e)) return t;
  return null;
}
const X2 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), G2 = (e) => /Android/.test(e);
function S_(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : X2(t) ? "x-safari-" + n.href : G2(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const x_ = (e) => X2(e) ? "Safari" : G2(e) ? "Chrome" : "your browser", Ha = "Xtrata Music player", k_ = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function xw(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: Ha, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((u) => !!u))];
  for (const u of s) {
    const d = e.standIn === u && k_.has(e.step);
    r.push({
      action: "linked",
      main: u,
      label: `${Ha} · ${t(u)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(u)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: Ha, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: Ha, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: Ha, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: Ha, detail: "Open on this device." });
    }
  return r;
}
const Uf = "xtrata.radio.novice", q2 = "xtrata.radio.novice.previewed.v1", kw = 6 * 6e4;
function v_(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Uf, r), n = r;
    else {
      if (r === "0")
        return t.set(Uf, null), { on: !1, preview: !1 };
      n = t.get(Uf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const A_ = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, vw = (e) => A_.test(e ?? ""), E_ = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, $_ = {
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
}, I_ = (e, t) => $_[e] ?? t;
function C_(e, t) {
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
const L_ = "Make your player once, with Face ID or your fingerprint, and the music starts.", T_ = "Checking your player…", Zh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function K2(e) {
  try {
    const t = JSON.parse(e.get(q2) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function N_(e, t) {
  const n = K2(e).filter((r) => r !== t);
  n.push(t), e.set(q2, JSON.stringify(n.slice(-50)));
}
function Df(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Zh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Zh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > kw ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > kw ? { ...e, phase: "done" } : e;
  }
}
const cu = (e) => e.phase === "open" || e.phase === "playing";
function B_(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const __ = [100, 250, 500, 1e3], M_ = (e, t = fo) => BigInt(e) * Gn(t);
function P_(e, t = fo, n = 0n) {
  const r = fs - e - n;
  return r > 0n ? Number(r / Gn(t)) : 0;
}
function H_(e, t = fo, n = 0n) {
  const r = e === void 0 ? 0 : P_(e, t, n);
  return __.map((s) => ({ plays: s, stx: M_(s, t), fits: e !== void 0 && s <= r }));
}
const O_ = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, U_ = (e) => O_[e.unit](e.amount), Cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Su = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function D_(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${Su(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${Su(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${Su(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function F_(e) {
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
    const a = H_(i.balance, i.fee, i.incoming);
    s(a);
    const u = B_(i.switches);
    (w = u.find((k) => k.id === r)) != null && w.on || (r = "stx");
    const d = [], f = Cn("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(Cn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Su(i.playsLeft, "play", "plays")} left.`));
    const l = D_(i.done);
    if (l && d.push(Cn("p", "ppp-restock__done", l)), i.arriving)
      d.push(Cn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(Cn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((k) => k.fits))
      d.push(Cn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const k = Cn("div", "ppp-restock__packs");
      k.setAttribute("role", "group"), k.setAttribute("aria-label", "How many plays");
      for (const U of a) {
        const D = Cn("button", "ppp-restock__pack" + (U.plays === n ? " is-on" : ""));
        D.type = "button", D.disabled = !U.fits, D.setAttribute("aria-pressed", String(U.plays === n)), D.append(Cn("b", "", U.plays.toLocaleString()), Cn("span", "", "plays")), D.onclick = () => {
          n = U.plays, o();
        }, k.append(D);
      }
      d.push(k);
      const S = Cn("div", "ppp-restock__ways");
      S.setAttribute("role", "group"), S.setAttribute("aria-label", "How to pay");
      for (const U of u) {
        const D = Cn("button", "ppp-restock__way" + (U.id === r ? " is-on" : ""));
        D.type = "button", D.disabled = !U.on, D.setAttribute("aria-pressed", String(U.id === r)), D.append(Cn("b", "", U.label), Cn("span", "", U.on ? U.blurb : "Soon")), D.onclick = () => {
          r = U.id, o();
        }, S.append(D);
      }
      d.push(S);
      const L = a.find((U) => U.plays === n);
      if (L && r === "stx") {
        const U = Cn("div", "ppp-restock__pay"), D = U_({ unit: "microSTX", amount: L.stx }), A = Cn("p", "ppp-restock__amount");
        A.append("Send ", Cn("b", "", D), " to your player:"), U.append(A, Cn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const E = Cn("div", "ppp-restock__row");
        E.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => ao(L.stx), "")), U.append(E), U.append(Cn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(U);
      }
    }
    d.push(Cn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = Cn("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), d.push(g), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = Cn("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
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
const Ao = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), j_ = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function R_(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: j_(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function z_(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = Ao(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function V_(e, t, n = "", r = 60) {
  const s = Ao(t).split(/\s+/).filter(Boolean), o = Ao(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const u = Ao(a.artist), d = Ao(a.title), f = String(a.id);
    if (o && u !== o) continue;
    let l = 0, g = !0;
    for (const w of s) {
      const k = w.replace(/^#/, "");
      if (d.includes(w)) l += d.startsWith(w) ? 0 : 1;
      else if (/^\d+$/.test(k) && f === k) l += 0;
      else if (u.includes(w)) l += 2;
      else if (/^\d+$/.test(k) && f.startsWith(k)) l += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: a, rank: l });
  }
  return i.sort((a, u) => a.rank - u.rank || a.s.id - u.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const zr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Aw = 12, X_ = 14, Ew = (e) => [...e.trim()].length <= X_;
function G_(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = zr("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const u = zr("div", "hint"), d = zr("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), f = zr("ol", "likesList find-list");
  u.setAttribute("role", "status");
  const l = zr("div", "likesTools");
  l.append(a), t.artistsMount ? (e.replaceChildren(l, u, f), t.artistsMount.replaceChildren(d)) : e.replaceChildren(l, u, d, f), a.oninput = () => {
    s = a.value, w();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", w(), t.load().then((k) => {
      n = k, r = "ready", w();
    }, () => {
      r = "failed", w();
    }));
  }
  function w() {
    const k = t.locked();
    if (a.disabled = k, k) {
      if (u.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const E = zr("button", "find-back", "Back to My player");
        E.type = "button", E.onclick = () => t.leaveAlbum(), u.append(" ", E);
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
      const E = zr("button", "", "Try again");
      E.type = "button", E.onclick = () => {
        r = "idle", g();
      }, u.append(E), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const S = z_(n), L = (E, N, X, re = "", R = "") => {
      const M = zr("button", "find-chip" + (R ? " " + R : "") + (N ? " is-on" : ""), E);
      return M.type = "button", M.setAttribute("aria-pressed", String(N)), re && (M.title = re), M.onclick = X, M;
    }, U = (E, N, X = "") => L(N, Ao(E.name) === Ao(o), () => {
      var re;
      o = Ao(E.name) === Ao(o) ? "" : E.name, w(), o && t.artistsMount && ((re = e.scrollIntoView) == null || re.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${E.name}’s ${E.songs === 1 ? "song" : `${E.songs} songs`}`, X);
    if (t.grid) {
      const E = S.filter((re) => Ew(re.name)), N = S.filter((re) => !Ew(re.name)), X = i ? N : N.filter((re) => Ao(re.name) === Ao(o));
      d.replaceChildren(
        ...E.map((re) => U(re, re.name)),
        ...N.length ? [L(i ? "Fewer artists" : `${N.length} more ${N.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, w();
        }, "", "find-more")] : [],
        ...X.map((re) => U(re, `${re.name} · ${re.songs}`, "find-chip--long"))
      );
    } else {
      const E = i ? S : S.slice(0, Aw);
      d.replaceChildren(
        ...E.map((N) => U(N, `${N.name} · ${N.songs}`)),
        ...S.length > Aw ? [L(i ? "Fewer artists" : `All ${S.length} artists`, !1, () => {
          i = !i, w();
        })] : []
      );
    }
    const D = V_(n, s, o), A = t.current();
    f.replaceChildren(...D.songs.map((E) => {
      var re, R;
      const N = zr("li", "lrow" + (E.id === A ? " now" : "")), X = zr("button", "lt", E.title);
      if (X.type = "button", X.title = `Play “${E.title}”${E.artist ? ` by ${E.artist}` : ""}`, X.onclick = () => t.play(E.id), (re = t.explicit) != null && re.call(t, E.id)) {
        const M = zr("span", "exp", "E");
        M.title = "Explicit lyrics: only plays when you choose it", X.append(" ", M);
      }
      if ((R = t.liked) != null && R.call(t, E.id)) {
        const M = zr("span", "find-liked", "♥");
        M.title = "You like this song", M.setAttribute("role", "img"), M.setAttribute("aria-label", "Liked"), N.append(X, M);
      } else N.append(X);
      return N.append(zr("span", "find-by", `${E.artist ? E.artist + " · " : ""}#${E.id}`)), N;
    })), u.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${S.length.toLocaleString()} artists. Search, or pick an artist.` : D.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : D.total > D.songs.length ? `Showing ${D.songs.length} of ${D.total.toLocaleString()}. Type more to narrow it down.` : `${D.total} ${D.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: w };
}
function q_(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const $w = (e, t, n) => p0(g0(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), K_ = 317, Y_ = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, W_ = 15 * 6e4, J_ = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Ff(e, t) {
  return e.standalone ? null : t ? "prompt" : J_(e) ? "ios" : null;
}
const za = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function Z_(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function Q_(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Vr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, eM = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function tM(e, t, n = "safari") {
  const r = Q_(n), s = Vr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", za.title);
  const o = Vr("div", "a2hs-card"), i = Vr("div", "a2hs-head"), a = Vr("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const u = Vr("div");
  u.append(Vr("h2", "", za.title), Vr("p", "", za.body)), i.append(a, u);
  const d = Vr("ol", "a2hs-steps");
  r.steps.forEach((g, w) => {
    const k = Vr("li");
    k.append(Vr("i", "", String(w + 1)), Vr("span", "", g)), d.append(k);
  });
  const f = Vr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(eM(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const l = Vr("button", "a2hs-close", za.close);
  return l.type = "button", l.onclick = t, o.append(i, d, l), s.append(o, f), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function nM(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Ff(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", za.label), e.button.title = za.label, e.button.onclick = () => {
    var a;
    const i = Ff(e.env(), !!t);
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
    i === "ios" && !n && (n = tM(e.icon, s, Z_(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Ff(e.env(), !!t) };
}
const Iw = document.getElementById("ppp");
Iw && rM(Iw);
function rM(e) {
  var H0, O0;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = Nx(), s = (c) => e.querySelector(c), o = s(".ppp-frame"), i = /in the listening wallet|One more passkey check|backup words in the box/;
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
  }, l = AT({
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
      const h = new Promise((ge, Le) => {
        d.addEventListener("load", () => ge(), { once: !0 }), setTimeout(() => Le(new Error("The listening wallet did not load.")), 15e3);
      });
      d.src = c + "/", o.replaceChildren(d), await h;
      const m = new kx({ walletOrigin: c, frame: d, timeoutMs: 30 * 6e4 }), p = /* @__PURE__ */ new Set([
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
      ]), Y = (ge, Le) => p.has(ge) ? m.request(ge, Le) : Promise.race([
        m.request(ge, Le),
        new Promise((Oe, pt) => setTimeout(() => pt(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await Y("listening.status"), { request: Y };
    },
    chain: {
      verify: iT,
      balance: cT,
      account: aT,
      owner: lT,
      broadcast: uT,
      transaction: dT,
      confirmedNonce: async (c) => {
        const h = await gi(`/v2/accounts/${c}?proof=0`);
        if (!Number.isSafeInteger(h == null ? void 0 : h.nonce) || h.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(h.nonce);
      }
    },
    signWithMain: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    deposit: (c, h, m) => new Promise((p, Y) => pm({
      recipient: h,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: c,
      network: new lu(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ge) => p(ge.txId || ""),
      onCancel: () => Y(new Error("Deposit cancelled. Nothing was sent.")),
      onError: Y
    })),
    validate: fT,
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
    changed: () => xt(l.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (c) => {
      var h, m;
      return D.funder(c, () => gT(c, gi), !!((m = (h = l.snapshot().gate) == null ? void 0 : h.gifts) != null && m.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (c) => {
        var h;
        return CT((h = await f("/radio/listening-wallet/backup?player=" + encodeURIComponent(c))) == null ? void 0 : h.backup);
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
    history: (c, h) => wT(c, (m) => gi(m), h),
    likesChanged: () => {
      var c, h;
      (h = (c = window.XtrataRadio) == null ? void 0 : c.refreshLikes) == null || h.call(c);
    },
    likeState: async (c, h) => {
      const m = await f("/radio/chain-likes?" + new URLSearchParams({ wallet: c, ids: String(h) })), p = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((Y) => (Y == null ? void 0 : Y.id) === h) : null;
      if (!p || typeof p.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: p.liked, by: Array.isArray(p.by) ? p.by.filter((Y) => typeof Y == "string") : p.liked ? [c] : [] };
    },
    likeSent: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: c, liked: h } })),
    nameOf: (c) => Mo(c) ?? void 0,
    likeConfirmed: (c, h) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: c, liked: h } })),
    likeFailed: (c) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: c } }))
  }), g = (c, h, m, p, Y, ge) => new Promise((Le, Oe) => pm({
    recipient: p,
    amount: Y.toString(),
    memo: ge,
    stxAddress: m,
    network: new lu(),
    appDetails: { name: c, icon: "/favicon.svg" },
    onFinish: (pt) => Le(pt.txId || ""),
    onCancel: () => Oe(new Error(h)),
    onError: Oe
  })), w = (c, h) => new Promise((m, p) => {
    var Oe, pt;
    const Y = ((Oe = h.shares) == null ? void 0 : Oe.contract) ?? ((pt = h.split) == null ? void 0 : pt.contract);
    if (!Y) {
      p(new Error("That order is paid in one go to the artist."));
      return;
    }
    const [ge, Le] = Y.split(".");
    fL({
      contractAddress: ge,
      contractName: Le,
      functionName: "send-many",
      // Paid per song: every holder's part, then the plays; plays included: the artist, then the plays.
      functionArgs: h.shares ? WL(h.shares, h.memo) : JL({ ...h.split, memo: h.memo }),
      postConditionMode: Si.Deny,
      postConditions: [PC(c, sc.Equal, BigInt(h.amount))],
      network: new lu(),
      stxAddress: c,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (en) => m(en.txId || ""),
      onCancel: () => p(new Error("Payment cancelled. Nothing was sent.")),
      onError: p
    });
  }), k = (c) => D.incomingStarter() && c.canAnother && c.hadGift === !1 && !c.main && c.listening && !c.createdHere && !c.brandNew && ["locked", "ready", "fund", "over", "link"].includes(c.step) && !c.busy ? () => void l.create({ quick: !0, another: !0 }) : null, S = (c) => k(c) && c.canForget ? () => {
    L.start(c), xt(l.snapshot());
  } : null, L = UB({
    json: f,
    unlock: () => void l.unlock(),
    returnAll: () => void l.returnFunds("all"),
    forget: () => l.forget(),
    backup: () => void l.backup(),
    keepBoth: (c) => k(c),
    who: (c) => St(c),
    changed: () => xt(l.snapshot()),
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
  }), U = () => ({ quick: !!D.incomingStarter(), ...L.claiming() ? { another: !0 } : {} }), D = nB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    pay: (c, h, m, p) => g("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", c, h, m, p),
    sign: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    giftSent: (c, h) => l.giftSent(c, h),
    claiming: (c) => l.giftClaiming(c),
    batchDays: () => {
      var c, h;
      return (h = (c = l.snapshot().gate) == null ? void 0 : c.gifts) == null ? void 0 : h.batchDays;
    },
    claimNew: (c) => k(c),
    replaceOld: (c) => S(c),
    album: { bind: (c) => l.bindAlbum(c), arrived: async (c, h, m, p) => {
      R.invalidate(), await l.albumArriving(c, h, m, p);
    } },
    who: (c) => St(c),
    changed: () => xt(l.snapshot()),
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
  }), A = (c) => {
    Promise.resolve(l.openAlbum(c)).then(() => {
      if (!hl()) return;
      const h = l.snapshot();
      window.dispatchEvent(new CustomEvent(h.slot === c && !h.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let E;
  const N = (c) => {
    c !== E && (E = c, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: c } })));
  }, X = document.getElementById("mastersBox"), re = X ? m_(X, {
    json: f,
    now: Date.now,
    changed: () => xt(l.snapshot()),
    signEdition: (c, h, m) => l.signEdition(c, h, m),
    signStatement: (c, h, m) => l.signEditionStatement(c, h, m),
    show: (c) => window.dispatchEvent(new CustomEvent(c === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    // The wallets under this player (umbrella.ts, made further down: before then, not known yet).
    others: () => {
      try {
        return Ue.otherWallets();
      } catch {
        return null;
      }
    },
    who: (c) => {
      try {
        return St(c);
      } catch {
        return `${c.slice(0, 6)}…${c.slice(-4)}`;
      }
    },
    play: (c) => {
      var h, m;
      (m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, R = fB({
    json: f,
    open: A,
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
    changed: () => xt(l.snapshot()),
    archived: (c) => ye.isArchived(c)
  }), M = {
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
  }, b = v_(location.search, M);
  b.on && (document.documentElement.dataset.novice = b.preview ? "preview" : "1");
  const _ = (c) => b.on && c.solo, W = b.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), z = W ? document.getElementById("album") : null, q = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (c) => void l.topUpAlbum(c),
    openPlayer: () => void l.openAlbum(0)
  }, J = z ? rw(z, q) : null, ye = OB({
    json: f,
    main: () => {
      const c = r.load();
      return c.isConnected && c.network === "mainnet" ? c.address : void 0;
    },
    sign: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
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
      R.invalidate(), xt(l.snapshot());
    },
    copies: (c, h) => {
      var m;
      return D.copies(c, h, ((m = l.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    open: (c) => Z(c, !0),
    who: (c) => St(c),
    art: { song: (c, h) => h && vo(String(c)) || Jl(String(c)), cover: (c) => Oa(c) },
    audition: NB({
      changed: () => xt(l.snapshot()),
      quiet: () => {
        var h;
        const c = window.XtrataRadio;
        try {
          (h = c == null ? void 0 : c.getState) != null && h.call(c).playing && c.playPause();
        } catch {
        }
      }
    }),
    changed: () => xt(l.snapshot()),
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
  }), Pe = FB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root;
      return { address: h, unlocked: !!h && ["ready", "fund", "over", "link"].includes(c.step) };
    },
    record: () => {
      const c = l.snapshot().award;
      return (c == null ? void 0 : c.state) === "claimed" && c.holds === !0 && !c.sendTx && Number.isSafeInteger(c.inscription) ? c.inscription : null;
    },
    copies: () => ye.all().filter((c) => Number.isSafeInteger(c.copy) && !!c.edition).map((c) => {
      var h, m;
      return { id: c.id, title: c.title, copy: c.copy, plays: !!((m = (h = c.edition) == null ? void 0 : h.terms) != null && m.plays) && c.edition.terms.plays !== "0" };
    }),
    sendInscription: (c, h) => l.sendInscription(c, h),
    sent: () => l.sentInscriptions(),
    signGive: (c, h, m) => l.signGive(c, h, m),
    gave: (c, h) => ye.gave(c, h),
    returnTo: () => {
      const c = l.snapshot();
      return c.returnToKind === "chosen" ? c.returnTo : void 0;
    },
    linked: () => l.snapshot().linked,
    setReturnTo: (c) => l.setReturnAddress(c),
    busy: () => !!l.snapshot().busy,
    changed: () => xt(l.snapshot()),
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
  }), Ue = GB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, m = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: m, canSign: m && l.canListener() };
    },
    hasStacksWallet: () => Cm(),
    signWallet: (c, h) => Xl({ ...h, network: "mainnet", stxAddress: c }),
    signListener: (c, h, m, p) => l.signListener(c, h, m, p),
    readOwn: () => l.listenerRead(),
    resolveName: async (c) => {
      var h;
      return ((h = await UN({ name: c, network: "mainnet" })) == null ? void 0 : h.address) ?? null;
    },
    showBox: () => u(!0),
    nameOf: (c) => Mo(c) ?? void 0,
    who: (c) => St(c),
    busy: () => !!l.snapshot().busy,
    changed: () => xt(l.snapshot()),
    now: () => Date.now()
  }), $ = YB({
    json: f,
    player: () => {
      const c = l.snapshot(), h = c.slot === 0 ? c.listening : c.root, m = !!h && ["ready", "fund", "over", "link"].includes(c.step);
      return { root: h, unlocked: m, canSign: m && l.canCompile() && l.canListener() };
    },
    songs: () => Ue.songsByWallet(),
    readSongs: () => Ue.readSongs(),
    mainWallet: () => Ue.mainWallet(),
    sign: (c, h) => l.signCompilation(c, h),
    who: (c) => St(c),
    showBox: () => u(!0),
    copy: (c) => Yh(c),
    link: (c) => `${location.origin}${location.pathname}?release=${c}`,
    openMasters: () => window.dispatchEvent(new CustomEvent("xtrata:radio-masters-open")),
    busy: () => !!l.snapshot().busy,
    changed: () => xt(l.snapshot())
  }), P = z ? HB(z) : null, ce = "xtrata.radio.award.later.v1";
  let Ie = "ready", Ne = !1, et = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(ce) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), Xt = !1;
  const tt = "xtrata.radio.tier.v1";
  let ke = (() => {
    const c = M.get(tt);
    return Wl(c) ? Vi(c) : null;
  })();
  const ne = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function fe(c) {
    var Y;
    if (c.listening && c.slot === 0 && ["fund", "ready", "over"].includes(c.step) && !(c.gift && c.gift.drop === void 0)) {
      let ge = null;
      try {
        ge = c.gift && !c.gift.player && c.gift.drop === "players" ? YN(BigInt(c.gift.amount)) : null;
      } catch {
        ge = null;
      }
      ((Y = c.award) == null ? void 0 : Y.state) === "claimed" && c.award.holds === !1 && (ge = null), ((ge == null ? void 0 : ge.id) ?? null) !== ((ke == null ? void 0 : ke.id) ?? null) && (ke = ge, M.set(tt, ge ? ge.id : null));
    }
    const h = document.documentElement;
    ke ? h.dataset.tier = ke.id : delete h.dataset.tier;
    const m = document.querySelector("#ppp .ppp-head h3");
    if (!m) return;
    let p = m.querySelector(".ppp-tier");
    if (!ke) {
      p == null || p.remove();
      return;
    }
    p || (p = j("span", "", "ppp-tier"), m.append(p)), p.dataset.tier = ke.id, p.textContent = `${ke.mark} ${ke.name.toUpperCase()} PLAYER`, p.title = `A ${ke.name} player from the Xtrata Music giveaway`;
  }
  const te = (() => {
    var c;
    try {
      return !!((c = window.matchMedia) != null && c.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), v = document.getElementById("a2hs");
  v && nM({
    button: v,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: te })
  });
  let F = b.on ? K_ : null, se = !1, xe = 0, be = "";
  b.on && f("/radio/giveaway/players/intro").then((c) => {
    const h = c && c.song === null ? null : Y_(c == null ? void 0 : c.song) ? c.song : F;
    h !== F && !se && (F = h, xt(l.snapshot()));
  }).catch(() => {
  });
  const H = (() => {
    try {
      const c = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(c) && c >= 1 && c <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(c));
      const h = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(h) && h >= 1 ? h : null;
    } catch {
      return null;
    }
  })(), ie = (c) => {
    var p, Y, ge;
    if (!se || F === null) return !1;
    if (Date.now() - xe > W_ || c.step === "ready")
      return c.step !== "ready" && (se = !1), !1;
    const h = (Y = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : Y.call(p), m = Number((ge = h == null ? void 0 : h.nowPlaying) == null ? void 0 : ge.tokenId);
    return Date.now() - xe < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== F ? (se = !1, !1) : !0;
  };
  function ue() {
    const c = window.XtrataRadio;
    if (!(F === null || !(c != null && c.playToken))) {
      se = !0, xe = Date.now(), l.holdFirstPlay(), xt(l.snapshot());
      try {
        c.playToken(F);
      } catch {
        se = !1;
      }
    }
  }
  const V = () => {
    var p, Y;
    if (!se || F === null) return null;
    const c = (Y = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : Y.call(p), h = c != null && c.nowPlaying && Number(c.nowPlaying.tokenId) === F ? c.nowPlaying : null, m = Nd.get(F);
    return { title: (h == null ? void 0 : h.title) || (m == null ? void 0 : m.title) || "", artist: (h == null ? void 0 : h.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${F}`, playing: !!(c != null && c.playing) };
  }, oe = b.on && z ? xB(z) : null, he = Date.now();
  let nt = !1, it = null, Ae = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Fe = () => {
    Ae = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    xt(l.snapshot());
  }, ht = (c, h) => {
    var ge;
    if (!oe || h || Ae) return null;
    if (!c.gate || c.step === "loading" || (nt = !0), !nt) return Date.now() - he < 1e4 ? "checking" : null;
    if (!_(c) || L.active() && c.step !== "intro") return null;
    if (c.step === "intro" || c.step === "unsupported") return D.incomingStarter() ? "gift" : "new";
    if (c.step === "locked") return "back";
    const p = c.slot === 0 && !((ge = c.gift) != null && ge.player), Y = p && !c.entries.some((Le) => Le.kind === "play");
    return c.step === "fund" && Y ? c.depositPending ? "arriving" : "empty" : c.step === "ready" && p && (it === "landed" || it === "arriving" && (Y || se)) ? "landed" : c.step === "loading" && it !== "checking" ? it : null;
  };
  let Ee = !1;
  const Ye = (() => {
    try {
      return q_(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function He(c, h, m = [], p) {
    if (!oe) return;
    const Y = p !== void 0 ? p : ht(c, h);
    if (it = Y, delete document.documentElement.dataset.noviceBoot, !Y) {
      oe.render(null, h);
      return;
    }
    const ge = [...m];
    Y === "arriving" && c.arrival && ge.push(Cd(c.arrival)), c.step === "unsupported" ? ge.push(j("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : c.error && ge.push(j("p", c.error, "ppp-warn"));
    const Le = Y === "gift" ? D.incomingStarter() : null;
    Le && (F === null || Ye) && !Ee && c.step === "intro" && !c.busy && !c.armed && !c.error && !ts && (Ee = !0, l.create({ quick: !0, ...L.claiming() ? { another: !0 } : {} })), oe.render({
      mode: Y,
      status: ge,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      canStart: (c.step === "intro" || c.step === "locked") && !ts,
      plays: Le ? Le.plays : Y === "landed" ? c.playsLeft : null,
      from: (Le == null ? void 0 : Le.from) ?? null,
      tier: ke,
      mystery: ne,
      spot: H,
      installed: te,
      intro: Le && F !== null && !Ye && c.step === "intro" ? { ready: !0 } : null,
      now: V(),
      albums: Y === "landed" ? It.map((Oe) => ({ title: Oe.title, by: Oe.subtitle, cover: Oa(Oe.cover), run: () => {
        Fe(), Z(Oe, !0);
      } })) : [],
      claimNew: Y === "back" ? k(c) : null,
      replaceOld: Y === "back" ? S(c) : null,
      start: () => {
        Le && F !== null && !Ye && ue(), l.create(U());
      },
      unlock: () => void l.unlock(),
      returning: () => void l.unlock(!0),
      restock: () => B(),
      full: () => {
        var en, Ct, kt;
        const Oe = window.XtrataRadio, pt = Y === "landed" && !((Ct = (en = Oe == null ? void 0 : Oe.getState) == null ? void 0 : en.call(Oe)) != null && Ct.playing);
        se = !1, Fe(), pt && ((kt = Oe == null ? void 0 : Oe.playPause) == null || kt.call(Oe));
      }
    });
  }
  oe && setTimeout(() => {
    nt || xt(l.snapshot());
  }, 10100), tl(() => {
    (oe != null && oe.showing() || document.documentElement.dataset.asking || ye.wantsArt()) && xt(l.snapshot());
  });
  const We = F_({
    input: () => {
      var Y, ge, Le, Oe;
      const c = l.snapshot();
      if (!["fund", "ready", "over"].includes(c.step)) return null;
      const h = c.slot === 0 ? { address: c.listening, balance: c.balance } : { address: c.root, balance: (Y = c.likeFunds) == null ? void 0 : Y.balance };
      if (!h.address) return null;
      const m = c.slot === 0 ? c.entries : [], p = m.filter((pt) => pt.kind === "play" && pt.status === "confirmed");
      return {
        playsLeft: h.balance === void 0 ? null : to(h.balance),
        balance: h.balance,
        incoming: 0n,
        fee: BigInt(((ge = c.gate) == null ? void 0 : ge.limits.playFee) ?? "300"),
        address: h.address,
        switches: ((Le = c.gate) == null ? void 0 : Le.restock) ?? {},
        backedUp: c.backedUp,
        done: p.length ? { plays: p.length, artists: new Set(p.map((pt) => pt.recipient)).size, likes: m.filter((pt) => pt.kind === "like" && pt.status === "confirmed" && pt.liked).length } : null,
        arriving: c.slot === 0 ? c.depositPending : !!((Oe = c.likeFunds) != null && Oe.pending)
      };
    },
    copyButton: (c, h, m, p) => Yr(c, h, m, p, () => {
      xt(l.snapshot());
    })
  }), B = () => {
    if (!l.snapshot().unproven) {
      We.open();
      return;
    }
    l.prove().then((c) => {
      c && We.open();
    });
  }, O = document.getElementById("albumList"), ae = O ? rw(O, q, { list: !0 }) : null, de = "xtrata.radio.album.last.v1", Ce = () => {
    try {
      const c = JSON.parse(localStorage.getItem(de) || "null");
      return c && typeof c.root == "string" && Number.isSafeInteger(c.slot) && c.slot > 0 && c.player && Array.isArray(c.player.tracks) ? c : null;
    } catch {
      return null;
    }
  };
  let at = "";
  const _e = (c) => {
    const h = JSON.stringify(c);
    if (h !== at) {
      at = h;
      try {
        localStorage.setItem(de, h);
      } catch {
      }
    }
  };
  let pe = null;
  window.XtrataRadioLikeHandler = (c) => {
    var m;
    if (!c || !Number.isSafeInteger(c.song) || c.song < 0) return !1;
    (m = l.snapshot().likeFunds) != null && m.album && (jt = !0), po();
    const h = hr(c.song, { title: c.title, artist: c.artist });
    return l.heart({ song: c.song, title: h.title || void 0, artist: h.artist || void 0, likedBy: Array.isArray(c.likedBy) ? c.likedBy : void 0 });
  };
  let Ve;
  window.XtrataRadioListeningIdentity = () => {
    const c = l.snapshot();
    return c.solo && c.step !== "off" && c.step !== "elsewhere" ? c.listening : void 0;
  };
  const je = (c) => {
    var m, p;
    const h = window.XtrataRadioListeningIdentity();
    h !== Ve && (Ve = h, (p = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || p.call(m));
  };
  let It = [], on = 0, dn = !1, I = null;
  const Q = (c) => {
    var h, m;
    dn || !((m = (h = c.gate) == null ? void 0 : h.gifts) != null && m.enabled) || Date.now() - on < 6e4 || (on = Date.now(), f("/radio/gift/featured").then((p) => {
      It = (Array.isArray(p == null ? void 0 : p.players) ? p.players : []).filter((Y) => Y && typeof Y.id == "string" && typeof Y.title == "string" && Array.isArray(Y.tracks) && Y.tracks.length > 0).slice(0, 6), dn = !0, It.length && xt(l.snapshot());
    }).catch(() => {
    }));
  }, le = (c) => {
    var h;
    return I && c.slot === 0 && !((h = c.gift) != null && h.player) && ["ready", "fund", "loading"].includes(c.step) ? I : null;
  }, Z = (c, h = !1) => {
    var p, Y;
    I = c, xt(l.snapshot());
    const m = c && h ? Ur(c)[0] : null;
    m && ((Y = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || Y.call(p, m.id));
  }, ee = /* @__PURE__ */ new Map(), ve = () => {
    var pt, en, Ct, kt, Lt, ot, Yt, wt, _n;
    const c = l.snapshot(), h = [], m = /* @__PURE__ */ new Set(), p = (lt) => Ur(lt).map((Wt) => ({ id: Wt.id, title: Wt.title })), Y = (lt) => {
      var Wn, ss;
      const Wt = (Wn = lt == null ? void 0 : lt.edition) == null ? void 0 : Wn.content, Mn = typeof ((ss = Wt == null ? void 0 : Wt.notes) == null ? void 0 : ss.liner) == "string" && Wt.notes.liner ? Wt.notes.liner : "", ro = Array.isArray(Wt == null ? void 0 : Wt.songNotes) ? Wt.songNotes.filter((tr) => Number.isSafeInteger(tr == null ? void 0 : tr.id) && typeof (tr == null ? void 0 : tr.note) == "string") : [];
      return { ...Mn ? { liner: Mn } : {}, ...ro.length ? { songNotes: Object.fromEntries(ro.map((tr) => [tr.id, tr.note])) } : {} };
    };
    ee.clear();
    const ge = c.slot === 0 && !((pt = c.gift) != null && pt.player);
    for (const lt of It)
      m.add(lt.id), ee.set(lt.id, lt), h.push({ key: "f:" + lt.id, id: lt.id, title: lt.title, by: lt.subtitle, format: "cd", songs: p(lt), removable: !1, archived: ye.isArchived(lt.id), playing: ge && (I == null ? void 0 : I.id) === lt.id });
    const Le = new Set(R.all().map((lt) => {
      var Wt;
      return (Wt = lt.player) == null ? void 0 : Wt.id;
    }).filter(Boolean)), Oe = new Map(ye.all().map((lt) => [lt.id, lt]));
    for (const lt of ye.all()) {
      if (m.has(lt.id) || Le.has(lt.id)) continue;
      m.add(lt.id), ee.set(lt.id, lt);
      const Wt = (Ct = (en = lt.edition) == null ? void 0 : en.content) == null ? void 0 : Ct.size;
      h.push({
        key: "r:" + lt.id,
        id: lt.id,
        title: lt.title,
        by: lt.subtitle || St(lt.artist),
        format: ((Lt = (kt = lt.edition) == null ? void 0 : kt.content) == null ? void 0 : Lt.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(lt),
        ...Y(lt),
        ...lt.copy ? { copy: Wt ? `No. ${lt.copy} of ${Wt.toLocaleString()}` : `No. ${lt.copy}` } : {},
        removable: !0,
        archived: ye.isArchived(lt.id),
        playing: ge && (I == null ? void 0 : I.id) === lt.id
      });
    }
    for (const lt of R.all()) {
      const Wt = lt.player;
      if (!Wt) continue;
      ee.set("s:" + lt.slot, Wt);
      const Mn = Oe.get(Wt.id), ro = (Yt = (ot = Mn == null ? void 0 : Mn.edition) == null ? void 0 : ot.content) == null ? void 0 : Yt.size;
      h.push({
        key: "s:" + lt.slot,
        id: Wt.id,
        title: Wt.title,
        by: Wt.subtitle,
        format: ((_n = (wt = Mn == null ? void 0 : Mn.edition) == null ? void 0 : wt.content) == null ? void 0 : _n.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(Wt),
        ...Y(Mn),
        ...Mn != null && Mn.copy ? { copy: ro ? `No. ${Mn.copy} of ${ro.toLocaleString()}` : `No. ${Mn.copy}` } : {},
        removable: !1,
        archived: ye.isArchived(Wt.id),
        playing: c.slot === lt.slot
      });
    }
    return h;
  }, Je = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), Xe = (c) => {
    var h, m;
    c && ((m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c));
  }, Me = V2({
    albums: ve,
    songArt: (c) => vo(String(c)) || Jl(String(c)) || "",
    now: () => {
      var m, p, Y;
      const c = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), h = Number((Y = c == null ? void 0 : c.nowPlaying) == null ? void 0 : Y.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    art: (c) => {
      var p;
      const h = ee.get(c.key.startsWith("s:") ? c.key : c.id), m = h ? (p = Ur(h)[0]) == null ? void 0 : p.id : void 0;
      return (h == null ? void 0 : h.cover) != null && Oa(h.cover) || ((h == null ? void 0 : h.cover) != null ? vo(String(h.cover)) : "") || (m ? vo(String(m)) : "");
    },
    play: (c, h) => {
      const m = l.snapshot();
      if (c.key.startsWith("s:")) {
        const ge = Number(c.key.slice(2));
        if (m.slot === ge) {
          Xe(h), Je();
          return;
        }
        Promise.resolve(l.openAlbum(ge)).then(() => {
          const Le = l.snapshot();
          if (Le.slot !== ge || Le.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => Xe(h), 300), Je();
        });
        return;
      }
      const p = ee.get(c.id);
      if (!p) return;
      const Y = () => {
        if (c.playing && !h) {
          Je();
          return;
        }
        Z(p, !h), Xe(h), Je();
      };
      m.slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && Y();
      }) : Y();
    },
    stop: (c) => {
      c.key.startsWith("s:") ? l.openAlbum(0) : Z(null);
    },
    archive: (c, h) => void ye.putAway(c.id, h),
    remove: (c) => void ye.removeAlbum(c.id),
    note: () => ye.note(),
    busy: () => ye.busy()
  }), Nt = document.getElementById("shopBox"), ct = () => document.documentElement.getAttribute("data-tab");
  let Et = !1;
  const Gt = Nt ? a_({
    json: f,
    who: (c) => St(c),
    coverArt: (c) => {
      var m;
      const h = (m = Ur(c)[0]) == null ? void 0 : m.id;
      return c.cover != null && Oa(c.cover) || (c.cover != null ? vo(String(c.cover)) : "") || (h ? vo(String(h)) : "");
    },
    songArt: (c) => vo(String(c)) || Jl(String(c)) || "",
    now: () => {
      var m, p, Y;
      const c = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), h = Number((Y = c == null ? void 0 : c.nowPlaying) == null ? void 0 : Y.tokenId);
      return { id: Number.isSafeInteger(h) ? h : null, playing: !!(c != null && c.playing) };
    },
    playing: (c) => {
      var m;
      const h = l.snapshot();
      return h.slot === 0 && !((m = h.gift) != null && m.player) && (I == null ? void 0 : I.id) === c.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (c, h) => {
      const m = () => {
        if (!h && (I == null ? void 0 : I.id) === c.id) {
          Je();
          return;
        }
        Z(c, !h), Xe(h);
      };
      l.snapshot().slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && m();
      }) : m();
    },
    stop: () => Z(null),
    buyBox: (c) => ye.buyBox(c),
    buyState: () => ye.buyState(),
    owned: (c) => ye.owned(c),
    changed: () => xt(l.snapshot()),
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
  }) : null, Ft = () => {
    if (!Gt || !Nt) return;
    const c = Gt.render(ct() === "shop");
    Nt.firstChild !== c && Nt.replaceChildren(c), Gt.wants() && ct() !== "shop" && !Et && (Et = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => xt(l.snapshot())), Gt && ((H0 = document.querySelector("#tabs [data-t=shop]")) == null || H0.removeAttribute("hidden"));
  let $t = Zh(), mn = null;
  const qn = (c) => {
    const h = b.preview && !ts && c.step === "intro" ? D.incomingAlbum() : null;
    return h ? ($t = Df($t, { kind: "offer", album: h.player.id, already: K2(M).includes(h.player.id) }), cu($t) ? h.player : null) : ($t = Df($t, { kind: "withdraw" }), null);
  }, hn = (c) => {
    const h = $t.phase;
    $t = Df($t, c), $t.phase !== h && ($t.album && ($t.phase === "playing" || $t.phase === "done") && N_(M, $t.album), xt(l.snapshot()));
  };
  setInterval(() => {
    $t.phase === "playing" && hn({ kind: "tick", at: Date.now() });
  }, 5e3);
  let To = "", Fr, ya = !1, Br = !1, ma;
  const No = (c, h) => {
    var lt, Wt, Mn, ro, Wn, ss, tr, ut, nn, an;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const p = h.depositPending && c.step === "fund" && ((lt = c.giftStop) == null ? void 0 : lt.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : c.giftStop, Y = mn, ge = ie(c), Le = p ? _(c) ? I_(p.reason, p.text) : p.text : null, Oe = Y || ge ? null : Le ?? (t && (!((Wt = c.gate) != null && Wt.here) || c.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), pt = c.slot === 0 && !((Mn = c.gift) != null && Mn.player) && !c.entries.some((Jn) => Jn.kind === "play"), en = !!oe && !Ae && _(c) && (c.step === "intro" || c.step === "unsupported" || c.step === "locked" || c.step === "fund" && pt), Ct = (p == null ? void 0 : p.reason) === "arriving" || (p == null ? void 0 : p.reason) === "tab" || en, kt = !!Oe && !Ct, Lt = kt ? null : Oe;
    kt !== ma && ((ro = m.setSample) == null || ro.call(m, kt), ma = kt), Lt && Lt !== Fr && (m.setGiftStop(Lt), Fr = Lt);
    const ot = c.step === "off" || c.step === "elsewhere" ? null : ((Wn = c.gift) == null ? void 0 : Wn.player) ?? Y ?? le(c) ?? null, Yt = ot ? ot.id + ":" + ot.cover + ":" + ot.tracks.map((Jn) => Jn.id).join(",") : "";
    Yt !== To && (m.setGiftPlayer(ot ? { id: ot.id, title: ot.title, subtitle: ot.subtitle, tracks: Ur(ot).map((Jn) => Jn.id), hidden: ((ss = VL(ot)) == null ? void 0 : ss.id) ?? null, cover: ot.cover } : null), To = Yt), Lt !== Fr && (m.setGiftStop(Lt), Fr = Lt);
    const wt = !ge && (p == null ? void 0 : p.reason) === "arriving";
    wt !== Br && ((tr = m.setGiftWait) == null || tr.call(m, wt), Br = wt);
    const _n = !!ot && (!!Y || !!((ut = c.albumLock) != null && ut.locked));
    _n !== ya && ((nn = m.setGiftLock) == null || nn.call(m, _n), ya = _n), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(c.step) && ((an = m.forgetWallets) == null || an.call(m));
  };
  let jt = !1;
  const Sn = /* @__PURE__ */ new Map(), wa = (c) => {
    if (!(c.step === "fund" && !c.depositPending && !!c.gift && !!c.listening && c.balance === 0n && !c.entries.some((p) => p.kind === "play") && (c.brandNew || c.createdHere))) return null;
    let m = Sn.get(c.listening);
    return m === void 0 && (m = Date.now(), Sn.set(c.listening, m)), Date.now() - m < Gu ? m : null;
  }, ba = (c) => c.step === "fund" && !c.depositPending && !!c.gift && c.balance === 0n && !c.entries.some((h) => h.kind === "play") && !!c.listening && Sn.has(c.listening), Bo = (c) => c ? c.slice(0, 6) + "…" + c.slice(-4) : "", to = (c) => {
    const h = l.snapshot().playCost || 350n;
    return c > Tn ? Number((c - Tn) / h) : 0;
  }, xn = (c) => (Number(c) / 1e6).toFixed(c < 1000n ? 6 : 4), Kn = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "now" : h < 60 ? `${h}m` : h < 1440 ? `${Math.round(h / 60)}h` : `${Math.round(h / 1440)}d`;
  }, _r = (c) => `https://explorer.hiro.so/txid/${c}?chain=mainnet`, j = (c, h = "", m = "") => {
    const p = document.createElement(c);
    return h && (p.textContent = h), m && (p.className = m), p;
  }, bt = (c, h, m = "") => {
    const p = j("button", c, m);
    return p.type = "button", p.onclick = h, p;
  }, Vn = (c, h) => {
    const m = j("a", c);
    return m.href = h, m.target = "_blank", m.rel = "noopener", m;
  }, vi = 6, Sa = 20;
  let Ss = !1, Mr = !1;
  const _o = (c) => {
    const h = Math.round((Date.now() - c) / 6e4);
    return h < 1 ? "just now" : h < 60 ? `${h} min ago` : h < 1440 ? `${Math.round(h / 60)} h ago` : `${Math.round(h / 1440)} ${Math.round(h / 1440) === 1 ? "day" : "days"} ago`;
  };
  tl(() => {
    Mr && xt(l.snapshot());
  });
  let es = null, Ai = location.hash === "#give";
  Ai && history.replaceState(null, "", location.pathname + location.search);
  let xs = !1;
  const wc = DN((c) => pN({ address: c, network: "mainnet" }), () => xt(l.snapshot())), Mo = (c) => wc.get(c), ts = b_(navigator.userAgent), Ei = (c, h) => {
    const m = navigator.userAgent, p = x_(m), Y = `${location.origin}${location.pathname}${h ? `#gift=${h}` : ""}`, ge = [j("p", `You are in ${c}'s built-in browser, where passkeys often do not work. Open this page in ${p} to make your ${b.on ? "player" : "listening wallet"}${h ? b.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Le = j("div", "", "ppp-open-row"), Oe = S_(Y, m);
    if (Oe) {
      const pt = j("a", `Open in ${p}`, "primary ppp-open-in");
      pt.href = Oe, pt.dataset.homeAction = "radio:open-in-browser", Le.append(pt);
    }
    return Le.append(Yr("copy-page-link", "Copy link", () => Y, Oe ? "" : "primary", () => xt(l.snapshot()))), ge.push(Le, j("p", `If that does not open ${p}, use ${c}'s menu (••• or ⋮) and choose "Open in ${p === "your browser" ? "browser" : p}", or paste the copied link there.`, "ppp-mute")), ge;
  }, St = (c) => Mo(c) ?? Bo(c), no = (c) => c.slice(0, 2).map(St).join(" and ") + (c.length > 2 ? ` and ${c.length - 2} more` : ""), ks = /* @__PURE__ */ new Map();
  let ho = !1;
  const jr = (c) => !c || /^(?:Inscription )?#\d+$/.test(c.trim()), po = () => {
    ho || (ho = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : null).then((c) => {
      for (const h of Array.isArray(c == null ? void 0 : c.tracks) ? c.tracks : []) {
        const m = Number(h == null ? void 0 : h.id);
        Number.isSafeInteger(m) && ks.set(m, { title: typeof h.title == "string" ? h.title : void 0, artist: typeof h.artist == "string" ? h.artist : void 0 });
      }
      xt(l.snapshot());
    }).catch(() => {
      ho = !1;
    }));
  }, hr = (c, h) => {
    const m = ks.get(c), p = Xm(c, [m == null ? void 0 : m.title, h == null ? void 0 : h.title].find((ge) => !jr(ge)) || ""), Y = zm(c, (m == null ? void 0 : m.artist) || (h == null ? void 0 : h.artist) || "");
    return { title: p, artist: Y };
  }, ns = (c) => {
    const { title: h, artist: m } = hr(c.song, c);
    return h ? `“${h}”${m ? ` — ${m}` : ""}` : `Song #${c.song}${m ? ` — ${m}` : ""}`;
  }, vs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, bc = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Sc(c) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(c.step) ? ["", ""] : c.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : c.step === "over" ? ["TOO MUCH", "bad"] : c.step === "locked" ? ["LOCKED", "mute"] : c.step === "intro" || c.step === "link" ? ["", ""] : c.step === "fund" ? c.depositPending ? ["ON ITS WAY", "warn"] : c.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : c.payingOn && c.session && c.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function ar(c, h, m = "", p) {
    const Y = j("dt", c), ge = j("dd", h, m);
    return p && ge.append(" ", p), [Y, ge];
  }
  const vr = document.getElementById("ppp-top"), wn = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, pr = () => {
    var h;
    const c = window.XtrataRadioConnectStacks;
    c ? c() : (h = document.getElementById("radio-wallet-connect")) == null || h.click();
  }, $i = () => {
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
      B();
      return;
    }
    wn();
  };
  vr && (vr.onclick = $i);
  const go = (c, h, m, p = "") => c.standIn && !c.mainConnected ? bt(`Connect ${St(c.standIn)} to add STX`, pr, p) : bt(h, m, p), Ii = (c) => {
    l.useLinked(c).then(() => wn());
  };
  let yo = null;
  const rs = () => {
    const c = xw(l.snapshot(), St);
    return c.length ? yo || (yo = new Promise((h) => {
      var Ct;
      const m = j("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let p = null;
      const Y = (kt) => {
        p = kt, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), yo = null, h(p);
      }), m.addEventListener("click", (kt) => {
        kt.target === m && Y(null);
      });
      const ge = (kt, Lt, ot, Yt, wt = !1) => {
        const _n = j("button", "", "ppp-connect__opt " + ot);
        return _n.type = "button", _n.disabled = wt, _n.onclick = Yt, _n.append(j("b", kt), j("span", Lt)), _n;
      }, Le = j("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Le.id = "ppp-connect-title";
      const Oe = c.map((kt) => ge(kt.label, kt.detail, "is-music", () => {
        if (Y("music"), kt.action === "linked" && kt.main) {
          Ii(kt.main);
          return;
        }
        const Lt = xw(l.snapshot(), St).find((ot) => ot.action !== "linked");
        (Lt == null ? void 0 : Lt.action) === "create" ? l.create() : (Lt == null ? void 0 : Lt.action) === "unlock" && l.unlock(), wn();
      }, !!kt.disabled)), pt = ge("Xverse or Leather", "If you already use one.", "is-stacks", () => Y("stacks")), en = bt("Cancel", () => Y(null), "quiet ppp-connect__cancel");
      m.append(Le, ...Oe, pt, en), document.body.appendChild(m), m.showModal(), (Ct = Oe.find((kt) => !kt.disabled)) == null || Ct.focus();
    }), yo) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = rs;
  const Bn = document.getElementById("playerId");
  let Ci = 0, mo = "";
  Bn && (Bn.onclick = async () => {
    const c = Bn.dataset.address;
    if (!c) return;
    const h = await Yh(c);
    Ci = Date.now(), Bn.classList.toggle("is-copied", h), Bn.querySelector(".who-t").textContent = h ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Ci >= 1400 && (Bn.classList.remove("is-copied"), mo = "", xa(l.snapshot()));
    }, 1500);
  });
  function xa(c) {
    if (!Bn) return;
    const h = mw(c);
    if (Bn.hidden = !h, !h) {
      delete Bn.dataset.address, mo = "";
      return;
    }
    if (Date.now() - Ci < 1400) return;
    const m = Mo(h), p = m ? l_(m) : c_(h);
    if (p + h === mo) return;
    mo = p + h, Bn.dataset.address = h, Bn.classList.toggle("is-name", !!m), Bn.querySelector(".who-t").textContent = p;
    const Y = `Your player${m ? ` · ${m}` : ""} · ${h}. Tap to copy the address.`;
    Bn.title = Y, Bn.setAttribute("aria-label", Y);
  }
  function As(c) {
    if (xa(c), !vr) return;
    const h = (Y, ge, Le) => {
      vr.hidden = !1, vr.className = "ppp-top" + (ge ? " is-" + ge : ""), vr.replaceChildren(j("span", "", "dot"), document.createTextNode(Y)), vr.title = Le;
    }, m = (Y) => {
      h("", "on", "Every play counts for the song’s owner");
      const ge = j("span");
      ge.append(`${Y.toLocaleString()} plays`, j("span", " left", "ppp-top-left")), vr.append(ge);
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
        return h(`Connect ${St(c.linked)}`, "warn", `This device's listening wallet belongs to ${St(c.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return h("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return h("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return c.depositPending ? h("Plays on their way", "quiet", "Plays start by themselves when they land") : h(c.entries.some((Y) => Y.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return c.phrase ? h("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : h("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return h("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return c.payingOn && p > 0 && !c.giftStop ? m(p) : h("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const er = document.getElementById("pppNudge"), os = document.getElementById("onair");
  (O0 = er == null ? void 0 : er.querySelector("button")) == null || O0.addEventListener("click", () => $i());
  const x = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, T = {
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
  let C = !1, G = 0, K = 0;
  function Be(c) {
    if (!y) return;
    const h = (c.step === "intro" || c.step === "connect" || c.step === "elsewhere") && !c.gift;
    h && !C && (C = !0, f("/radio/giveaway/players").then((p) => {
      (p == null ? void 0 : p.state) !== "open" || typeof p.free != "number" || typeof p.total != "number" || p.free <= 0 || (G = p.free, K = p.total, Be(l.snapshot()));
    }).catch(() => {
    })), y.hidden = !(h && G > 0);
    const m = y.querySelector(".claim-n");
    m && G > 0 && (m.textContent = `${G.toLocaleString()} of ${K.toLocaleString()} left`);
  }
  const me = document.getElementById("youStatus");
  function Qe(c) {
    if (!me || c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, m = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "intro" || c.step === "connect" || c.step === "elsewhere";
    me.dataset.on = m ? "1" : "0";
    const Y = me.querySelector("b"), ge = me.querySelector(".you-status__t > span");
    !Y || !ge || (Y.textContent = m ? "Connected to Xtrata Music" : p ? "No player connected" : "Your player is not connected", ge.textContent = m ? "Every play goes to the artist, and your likes are saved." : p ? "Connect a player to play songs and pay the artists you listen to." : c.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function rt(c) {
    if (c.step === "loading") return;
    const h = c.session ? Math.min(c.session.playsLeft, c.playsLeft) : 0, m = c.step === "ready" && c.payingOn && h > 0 && !c.giftStop, p = c.step === "fund" && c.depositPending, Y = c.step === "elsewhere" && !t, ge = m || p || Y ? "" : x[c.step] ?? "", Le = m ? "on" : Y ? "free" : ge ? "off" : "";
    Le ? document.documentElement.dataset.ppp = Le : delete document.documentElement.dataset.ppp, os && (os.hidden = !Le || Le === "free", os.querySelector(".onair-sub").textContent = m ? `${h.toLocaleString()} plays left` : "Plays off"), er && (er.hidden = Le !== "off" && Le !== "free", er.classList.toggle("is-free", Le === "free"), Le === "free" ? (er.querySelector(".nudge-t").textContent = "You’re on the free player", er.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", er.querySelector("button").textContent = "Get a player") : Le === "off" && (er.querySelector(".nudge-t").textContent = ge, er.querySelector(".nudge-s").textContent = _(c) && c.step === "intro" ? L_ : "Until then you hear the first 30 seconds of each song.", er.querySelector("button").textContent = T[c.step] ?? "Start"));
  }
  let yt = "";
  function mt(c) {
    var ge;
    let h = e.querySelector(".ppp-move");
    if (!h) {
      const Le = e.querySelector(".ppp-wallets");
      if (!Le) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-move", h.append(j("summary", "⇄ Move to another player"), j("div", "", "ppp-move-body")), (e.querySelector(".ppp-compile") ?? e.querySelector(".ppp-umbrella:not(.ppp-compile)") ?? Le).after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => xt(l.snapshot()));
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-move-body"), Y = Pe.body(h.open);
    p.contains(document.activeElement) && ((ge = document.activeElement) == null ? void 0 : ge.tagName) === "INPUT" || p.replaceChildren(...Y ?? []);
  }
  function $n(c) {
    let h = e.querySelector(".ppp-umbrella:not(.ppp-compile)");
    if (!h) {
      const Oe = e.querySelector(".ppp-wallets");
      if (!Oe) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella", h.append(j("summary", "👥 Your wallets"), j("div", "", "ppp-umbrella-body")), Oe.after(h);
    }
    Ue.walking() && (h.open = !0), h.ontoggle ?? (h.ontoggle = () => xt(l.snapshot()));
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-umbrella-body"), Y = Ue.body(h.open), ge = Ue.summary();
    h.querySelector("summary").textContent = "👥 Your wallets" + (ge ? " · " + ge : "");
    const Le = document.activeElement;
    Le && p.contains(Le) && Le.tagName === "INPUT" && Le.type === "text" || p.replaceChildren(...Y ?? []);
  }
  function Yn(c) {
    let h = e.querySelector(".ppp-compile");
    if (!h) {
      const Le = e.querySelector(".ppp-umbrella:not(.ppp-compile)");
      if (!Le) return;
      h = document.createElement("details"), h.className = "ppp-fold ppp-umbrella ppp-compile", h.append(j("summary", "♫ Make an album from your wallets"), j("div", "", "ppp-umbrella-body")), Le.after(h);
    }
    h.ontoggle ?? (h.ontoggle = () => xt(l.snapshot())), $.walking() && (h.open = !0);
    const m = c.slot === 0 && !!c.listening && ["ready", "fund", "over", "link"].includes(c.step);
    if (h.hidden = !m, !m) return;
    const p = h.querySelector(".ppp-umbrella-body"), Y = $.body(h.open), ge = document.activeElement;
    ge && p.contains(ge) && ge.tagName === "INPUT" && ge.type === "text" || p.replaceChildren(...Y ?? []);
  }
  function wo(c) {
    const h = j("div", "", "ppp-pick");
    c.funderMultiple && c.returnToKind === "funder" && h.append(j("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), c.returnToKind === "funder" && h.append(j("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = j("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = yt, m.oninput = () => {
      yt = m.value;
    };
    const p = bt(c.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      l.setReturnAddress(m.value), yt = "";
    }, "tiny");
    return h.append(m, " ", p), c.returnToKind === "chosen" && h.append(" ", bt("Back to the funder", () => l.clearReturnAddress(), "tiny")), h;
  }
  const Li = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function cr() {
    const c = j("p", Li + " ", "ppp-mute");
    return c.append(Vn("Xverse", "https://www.xverse.app/download"), " · ", Vn("Leather", "https://leather.io/install-extension")), c;
  }
  let Po = "";
  const ka = (c) => {
    const h = document.documentElement, m = c.solo && !c.main ? c.listening ? Bo(c.listening) : "new" : "", p = Cm() ? "1" : "", Y = c.standIn && !c.mainConnected ? St(c.standIn) : "";
    `${m}|${p}|${Y}` !== Po && (Po = `${m}|${p}|${Y}`, m ? h.dataset.pppSolo = m : delete h.dataset.pppSolo, Y ? h.dataset.pppAs = Y : delete h.dataset.pppAs, p ? h.dataset.pppWalletInstalled = p : delete h.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const c of [1500, 4e3, 9e3]) setTimeout(() => xt(l.snapshot()), c);
  function bo(c, h = "") {
    const m = j("div", "", "ppp-topup"), p = Es(c);
    m.append(j("span", "Add plays from My player: ", "ppp-mute"));
    for (const Y of wu) {
      const ge = bt(`+${Y.toLocaleString()}`, () => void l.topUpAlbum(Y), h);
      ge.disabled = p === void 0 || p < Y || c.depositPending || !!c.busy, m.append(ge);
    }
    return p !== void 0 && p < wu[0] && m.append(j("p", "My player needs plays first (switch to My player above).", "ppp-mute")), m;
  }
  const Es = (c) => {
    var p;
    const h = (p = c.likeFunds) == null ? void 0 : p.balance;
    if (h === void 0 || !c.playCost) return;
    const m = h - Tn - 6000n;
    return m > 0n ? Number(m / c.playCost) : 0;
  };
  function W2(c) {
    const h = c.likeFunds;
    if (!h || !h.album || !h.low && !h.pending) return [];
    if (h.low || (jt = !1), h.low && !jt) return [];
    const m = j("div", "", "ppp-pick ppp-lowbox");
    if (!h.low) {
      if (!h.txid) return [];
      const Y = j("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return h.txid && Y.append(Vn("View", _r(h.txid))), m.append(Y), [m];
    }
    m.append(j("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(j("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(j("p", h.address, "ppp-addr-full"));
    const p = j("div", "", "ppp-open-row");
    if (p.append(Yr("copy-likes-address", "Copy address", () => h.address, "primary", () => xt(l.snapshot()))), h.main && !c.solo) {
      const Y = fs - (h.balance ?? 0n);
      Y > 0n && p.append(go(c, `Pay ${ao(Y)} STX from my wallet`, () => void l.topUpLikes(), "primary"));
    }
    return m.append(p), m.append(j("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const Cd = (c) => {
    const h = j("div", "", "ppp-wait");
    h.dataset.since = String(c.since), h.dataset.grace = String(c.graceMs), h.setAttribute("role", "progressbar"), h.setAttribute("aria-label", "Your plays are arriving");
    const m = j("p", "", "ppp-wait-t"), p = j("div", "", "ppp-wait-track");
    return p.append(j("div", "", "ppp-wait-fill")), h.append(m, p), $0(h), h;
  };
  function $0(c) {
    const h = Number(c.dataset.since), m = Number(c.dataset.grace) || 6e4, p = Math.max(0, Date.now() - h), Y = c.querySelector(".ppp-wait-fill"), ge = c.querySelector(".ppp-wait-t");
    if (p < m) {
      const Le = Math.ceil((m - p) / 1e3);
      Y.style.width = Math.max(4, Math.min(95, p / m * 100)).toFixed(0) + "%", ge.textContent = `Loading your plays · ${Le}s`, c.classList.remove("is-long"), c.setAttribute("aria-valuenow", String(Math.round(p / m * 100)));
    } else
      Y.style.width = "", ge.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", c.classList.add("is-long"), c.removeAttribute("aria-valuenow");
  }
  let I0 = 0;
  setInterval(() => {
    const c = document.querySelectorAll(".ppp-wait");
    if (!c.length) {
      I0 = 0;
      return;
    }
    c.forEach($0), ++I0 % 10 === 0 && xt(l.snapshot());
  }, 1e3);
  let Ld = null;
  function J2(c) {
    if (c.step === "loading" && Ld !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(c.step) || !!c.busy || c.armed || !!D.pendingCode() && !["ready", "fund", "over"].includes(c.step);
    m !== Ld && (Ld = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function xt(c) {
    var X0, G0, q0, K0, Y0, W0, J0, Z0, Q0, eg, tg, ng, rg, og, sg, ig, ag;
    if (ye.sync(), pe && ["ready", "fund", "over"].includes(c.step) && !c.busy) {
      const Se = pe;
      pe = null, c.root === Se.root && c.slot !== Se.slot && l.openAlbum(Se.slot);
    }
    const h = D.inProgress(c), m = wa(c), p = h && c.step === "fund" ? { ...c, depositPending: !0 } : m !== null ? { ...c, depositPending: !0, arrival: { since: m, graceMs: Gu } } : c, Y = p.error === qu;
    if (je(), Q(c), fe(c), mn = qn(c), No(c, p), J2(p), ka(p), !h && D.inProgress(c)) return;
    if (As(p), re == null || re.render(mw(p)), Ft(), rt(p), Be(p), Qe(p), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(p.step), n.textContent = p.step === "loading" || !p.gate ? b.on ? T_ : "Checking your listening wallet…" : b.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = p.step === "off", e.hidden) {
      He(p, !1);
      return;
    }
    const [ge, Le] = Sc(p), Oe = s(".ppp-state");
    Oe.textContent = ge, Oe.className = "ppp-state" + (Le ? " ppp-state--" + Le : ""), Oe.hidden = !ge;
    const pt = !!p.busy || p.armed, en = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(p.step) && (pt || !["intro", "loading"].includes(p.step));
    o.hidden = !en, o.classList.toggle("ppp-frame--rest", !pt && !xs);
    const Ct = p.busy && i.test(p.busy) ? p.busy : "";
    o.classList.toggle("ppp-frame--ask", !!Ct), Ct && Ct !== a && requestAnimationFrame(() => u(!1)), a = Ct;
    const kt = s(".ppp-frame-label");
    kt.hidden = !0;
    const Lt = ET(p) ?? es;
    es = Lt;
    const ot = "xtrata.radio.ppp.heard.v1", Yt = (() => {
      try {
        return localStorage.getItem(ot) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Yt && p.entries.some((Se) => Se.kind === "play"))
      try {
        localStorage.setItem(ot, "1");
      } catch {
      }
    const wt = Yt || p.slot > 0 && ((((X0 = p.likeFunds) == null ? void 0 : X0.balance) ?? 0n) > 0n || R.count() > 1), _n = _(p), lt = !_n && IT({ ...p, heard: wt }, Lt);
    s(".ppp-badge").hidden = !lt;
    const Wt = s(".ppp-steps"), Mn = s(".ppp-stage");
    Wt.hidden = Mn.hidden = !lt, Lt && lt && (Wt.replaceChildren(...Gh(p.solo).map((Se, ze) => {
      const vt = j("li", "", ze < Lt.at ? "done" : ze === Lt.at ? Lt.blocked ? "now blocked" : "now" : "");
      return vt.append(j("span", ze < Lt.at ? "✓" : String(ze + 1), "n"), Se), ze === Lt.at && vt.setAttribute("aria-current", "step"), vt;
    })), Mn.textContent = Lt.caption, Mn.className = "ppp-stage " + (Lt.at >= Gh(p.solo).length ? "ppp-ok" : Lt.blocked ? "ppp-bad" : "ppp-cyan"));
    const ro = s(".ppp-facts"), Wn = [];
    p.main && ((G0 = p.gate) != null && G0.here) && !p.solo && Wn.push(...ar("Your wallet", St(p.main), "ppp-addr-short"));
    const ss = () => {
      if (!p.listening) return;
      const Se = Yr("copy-listening", "Copy", () => p.listening || "", "tiny", () => xt(l.snapshot()));
      Wn.push(...ar(p.slot > 0 ? "Album wallet" : p.linked ? "My player (technical)" : "My player wallet", Bo(p.listening), "ppp-addr-short", Se));
    };
    if (p.linked || ss(), p.listening && p.step !== "intro") {
      const Se = (() => {
        try {
          return Ue.chosenMain();
        } catch {
          return;
        }
      })();
      if (p.linked && Se && Se !== p.linked)
        Wn.push(...ar("Credited to", `${St(Se)} · plays, likes and awards (your main name)`, "ppp-ok")), Wn.push(...ar("Returns go to", `${St(p.linked)} · your linked wallet`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), ss();
      else if (p.linked)
        Wn.push(...ar("Credited to", `${St(p.linked)} · plays, likes and returns`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), ss();
      else if (p.solo) {
        p.creditedTo && Wn.push(...ar("Credited to", `${St(p.creditedTo)} · plays and likes`, "ppp-ok"));
        const ze = p.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : p.returnTo ? `${St(p.returnTo)} · ${p.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : p.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Wn.push(...ar("Returns go to", p.gift ? ze : p.returnTo && !Mo(p.returnTo) ? ze.replace(Bo(p.returnTo), p.returnTo) : ze, p.returnTo && !p.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Wn.push(...ar("Linked to", "not linked yet", "ppp-warn"));
    }
    if (p.linkedListening.length && ((q0 = p.gate) != null && q0.here)) {
      const Se = p.linkedListening.map((ze) => Bo(ze) + (ze === p.listening ? " (this one)" : "")).join(", ");
      Wn.push(...ar(p.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", Se, "ppp-addr-short"));
    }
    if (p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step)) {
      const Se = p.step === "fund" && p.depositPending ? "ppp-mute" : p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Wn.push(...ar("Balance", `${ao(p.balance)} STX · about ${p.playsLeft.toLocaleString()} plays`, Se));
    }
    const tr = p.entries.find((Se) => Se.kind === "play");
    tr && po(), tr && Wn.push(...ar("Last paid song", `${ns(tr)} → ${St(tr.recipient)}`, vs[tr.status] || "")), ro.replaceChildren(...Wn), ro.hidden = !Wn.length;
    const ut = [], nn = [], an = [], Jn = [], U0 = Gn(BigInt(((K0 = p.gate) == null ? void 0 : K0.limits.playFee) ?? "300")), D0 = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${ao(zu)} STX to the song holder, plus a ${ao(U0 - zu)} STX network fee.`, F0 = !!p.busy;
    switch (p.step) {
      case "elsewhere": {
        if (ut.push(j("p", "Pay artists as you listen.")), (Y0 = p.gate) != null && Y0.radioUrl) {
          const ze = j("p");
          ze.append(Vn("Open the pay-per-play radio →", p.gate.radioUrl)), ut.push(ze);
        }
        nn.push(j("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (p.linked) {
          const ze = [p.linked, ...p.others];
          ut.push(j("p", ze.length > 1 ? `This device has listening wallets for ${no(ze)}.` : `This device has a listening wallet for ${St(p.linked)}.`)), nn.push(j("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), ze.slice(0, 3).forEach((vt, pn) => an.push(bt(`Open ${St(vt)}`, () => Ii(vt), pn === 0 ? "primary" : "")));
        } else
          ut.push(j("p", "Connect your wallet to pay artists as you listen.")), nn.push(j("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        ut.push(j("p", `This device's listening wallet belongs to ${St(p.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), nn.push(j("p", `You are connected as ${St(p.main)}. Switch to the linked wallet to continue listening.`)), nn.push(j("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), an.push(bt("Switch wallet", pr, "primary"));
        break;
      case "not-invited":
        ut.push(j("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        ut.push(j("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        ut.push(j("p", "Every play counts for the song’s owner, on-chain.")), nn.push(j("p", D0)), nn.push(j("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), nn.push(j("p", p.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !p.solo && p.main && p.others.length ? (ut.push(j("p", `This device already has a listening wallet for ${no(p.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), nn.push(j("p", `Otherwise, set up a new listening wallet for ${St(p.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !p.solo && p.main && nn.push(j("p", `This is the listening wallet for ${St(p.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), p.solo && nn.push(j("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const Se = D.liveGift();
        an.push(bt(Se ? "Claim my gift · no wallet needed" : p.solo ? "Start listening · no wallet needed" : p.others.length && p.main ? `Set up for ${St(p.main)}` : "Start listening", () => void l.create(L.claiming() ? { another: !0 } : void 0), "primary")), !Se && !p.solo && p.main && p.others.length && an.push(bt("Switch wallet", pr)), !Se && p.solo && an.push(bt("I have a Stacks wallet", pr)), an.push(bt("I already have a listening wallet", () => void l.unlock(!0))), Se && an.push(bt("Not now", () => D.setAside(), "quiet"));
        break;
      case "locked":
        p.armed || (ut.push(j("p", "Locked.", "ppp-mute")), an.push(bt("Unlock", () => void l.unlock(), "primary"))), p.standIn ? Jn.push(bt("Use a different listening wallet", () => void rs().then((ze) => {
          ze === "stacks" && pr();
        }), "quiet")) : Jn.push(bt("Use a different listening wallet", () => void l.unlock(!0), "quiet"));
        break;
      case "link":
        ut.push(j("p", `Link to ${St(p.main)} · free`)), nn.push(j("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), nn.push(j("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), an.push(bt(p.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void l.link(), "primary"));
        break;
      case "loading":
        ut.push(j("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (p.depositPending ? p.arrival && ut.push(Cd(p.arrival)) : ba(p) ? ut.push(j("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (W0 = p.gift) != null && W0.player ? ut.push(j("p", "Out of plays · add more to keep listening", "ppp-bad")) : p.entries.length ? ut.push(j("p", "No plays left · add plays to keep counting", "ppp-bad")) : ut.push(j("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / U0)).toLocaleString()} plays`)), p.entries.length && nn.push(j("p", "Playback is paused until your top-up confirms.")), p.payingOn && !p.entries.length && nn.push(j("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), h ? nn.push(j("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : p.depositPending ? nn.push(j("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : p.solo ? (nn.push(j("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), nn.push(j("p", p.listening || "", "ppp-addr-full")), p.listening && !p.depositPending && an.push(Yr("copy-address", "Copy my address", () => p.listening || "", "primary", () => xt(l.snapshot())))) : nn.push(j("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), p.depositPending && p.depositTxid) {
          const ze = j("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          ze.append(Vn("View", _r(p.depositTxid))), ut.push(ze);
        } else p.allowance > 0n && !p.solo && !p.depositPending && an.push(go(p, `Deposit ${ao(p.allowance)} STX from my wallet`, () => void l.deposit(), "primary"));
        break;
      }
      case "over":
        p.phrase ? (ut.push(j("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), ut.push(j("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), an.push(bt("Back up my player · 24 words", () => void l.backup(), "primary"))) : (ut.push(j("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), ut.push(j("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), p.solo && !p.returnTo && (ut.push(j("p", p.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), ut.push(wo(p))), (!p.solo || p.returnTo) && an.push(bt("Return excess", () => void l.returnFunds("excess"), p.phrase ? "" : "primary"), bt("Return all", () => void l.returnFunds("all")));
        break;
      case "ready":
        if (p.payingOn && p.session && p.session.playsLeft > 0 && ((J0 = p.giftStop) == null ? void 0 : J0.reason) !== "off") {
          const ze = Math.min(p.session.playsLeft, p.playsLeft);
          ut.push(j("p", `${ze.toLocaleString()} plays left`, "ppp-ok")), nn.push(j("p", D0 + " The heart likes or unlikes from this wallet for 0.0003 STX.")), an.push(bt("Switch off", () => void l.switchOff()));
        } else
          ut.push(j("p", "Switch on music support to listen.", "ppp-mute")), an.push(bt("Switch plays on", () => void l.switchOn(), "primary"));
        p.queued && ut.push(j("p", p.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${p.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), p.balanceState === "low" && ut.push(j("p", "Running low on plays", "ppp-warn")), p.aboveTarget && ut.push(j("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), p.depositPending ? ut.push(j("p", "Plays on their way…", "ppp-warn")) : p.allowance > 0n && p.balanceState !== "ok" && !p.solo && an.push(go(p, `Top up ${ao(p.allowance)} STX`, () => void l.deposit()));
        break;
    }
    if (p.solo && p.listening && !p.depositPending) {
      const Se = p.step === "fund", ze = p.step === "ready" && (p.balanceState === "low" || !!p.gift && p.giftPlays <= 20);
      Se ? an.unshift(bt("Add plays", () => B(), "primary")) : ze ? an.push(bt("Add plays", () => B(), "primary")) : p.step === "ready" && Jn.push(bt("Add plays", () => B(), "quiet"));
    }
    if (p.solo && p.walletCannotSolo && nn.push(j("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), p.solo && ["fund", "ready"].includes(p.step) && ((p.balance ?? 0n) > 0n && p.slot === 0 && nn.push(wo(p)), nn.push(cr()), p.slot === 0 && p.step === "ready" && p.entries.some((Se) => Se.kind === "play" && Se.status === "confirmed"))) {
      const Se = j("p", "New to Stacks? ", "ppp-mute");
      Se.append(Vn("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), ut.push(Se);
    }
    if (p.walletOutdated && nn.push(j("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), p.stuck && (ut.push(j("p", p.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${p.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), an.push(bt("Clear stuck payments", () => void l.clearStuck()))), ["ready", "fund"].includes(p.step) && (p.returnTo || p.gift) && (p.balance ?? 0n) > 0n && Jn.push(bt(p.linked ? "Return all to my wallet" : p.gift ? "Return what is left…" : `Return all to ${St(p.returnTo)}`, () => void l.returnFunds("all"), "quiet")), p.slot > 0 && ((Z0 = p.gift) != null && Z0.player) && ["ready", "fund"].includes(p.step) && p.giftPlays > 20 && Jn.push(bo(p, "quiet")), p.phrase && ["ready", "fund", "over"].includes(p.step) && Jn.push(bt(p.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void l.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(p.step) && Jn.push(bt("Lock", () => void l.lock(), "quiet")), en && !pt && Jn.push(bt(xs ? "Hide listening wallet box" : "Show listening wallet box", () => {
      xs = !xs, xt(l.snapshot());
    }, "quiet")), [...an, ...Jn].forEach((Se) => Se.disabled = F0), F0 && (an.length = 0), !_n && p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step) && !(p.step === "fund" && p.depositPending && p.balance === 0n) && !((Q0 = p.gift) != null && Q0.player)) {
      const Se = p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad", ze = ut.at(0);
      p.step === "ready" && ze ? ze.append(j("span", ` · ${xn(p.balance)} STX`, Se)) : ut.push(j("p", `Balance ${xn(p.balance)} STX`, Se));
    }
    if (_n) {
      for (const vt of [...an, ...Jn]) {
        const pn = E_[vt.textContent ?? ""];
        pn && (vt.textContent = pn);
      }
      for (let vt = ut.length - 1; vt >= 0; vt--) vw(ut[vt].textContent) && nn.unshift(...ut.splice(vt, 1));
      for (let vt = an.length - 1; vt >= 0; vt--) vw(an[vt].textContent) && Jn.unshift(...an.splice(vt, 1));
      const Se = p.entries.some((vt) => vt.kind === "play"), ze = C_(p.step, { played: Se, arriving: p.depositPending });
      ze.length && ut.length && ze.shift(), ut.push(...ze.map((vt) => j("p", vt, "ppp-mute")));
    }
    if ((eg = p.gift) != null && eg.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(p.step)) {
      const Se = j("p", "", "ppp-gift");
      Se.append(`💿 Album · ${p.gift.player.title}`), p.gift.player.subtitle && Se.append(" · ", p.gift.player.subtitle);
      const ze = ["ready", "fund", "over"].includes(p.step) && p.balance !== void 0 ? p.giftPlays === 0 && p.depositPending ? j("span", " · plays on their way", "ppp-warn") : j("span", p.giftPlays === 0 ? " · no plays left" : ` · ${p.giftPlays.toLocaleString()} ${p.giftPlays === 1 ? "play" : "plays"} left`, p.giftPlays === 0 ? "ppp-bad" : p.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      ze && Se.append(ze);
      const vt = (tg = ut.at(0)) == null ? void 0 : tg.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (p.step === "ready" && vt && /STX/.test(vt.textContent ?? "") && vt.remove(), ut.unshift(Se), p.giftPlays <= 20 && ["ready", "fund"].includes(p.step) && !p.depositPending)
        if (p.slot > 0)
          ut.splice(1, 0, j("p", p.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), bo(p, "primary"));
        else {
          const pn = j("p", p.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          pn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), pn.append(Vn("Xverse", "https://www.xverse.app/download"), " and ", Vn("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), ut.splice(1, 0, pn);
        }
    }
    if (p.gift && !p.linked && ["fund", "ready", "over"].includes(p.step) && p.returnPlan.state === "ready") {
      const Se = p.returnPlan, ze = j("div", "", "ppp-pick");
      ze.append(j("p", Se.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const vt = j("ul", "", "ppp-gift-list");
      Se.steps.forEach((pn, vc) => {
        const Ts = pn.kind === "gift" ? "the unused gift" : pn.kind === "deposit" ? "what was added to it" : "the rest", Pr = j("li");
        Pr.append(j("span", `${vc + 1}. ${ao(BigInt(pn.send))} STX · ${Ts}`, "t"), j("span", pn.to ? ` → ${St(pn.to)}` : " → choose an address below", pn.to ? "ppp-mute" : "ppp-warn")), vt.append(Pr);
      }), ze.append(vt), Se.kept && ze.append(j("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), Se.steps.some((pn) => !pn.to) && ze.append(wo(p)), ze.append(bt(Se.steps.length > 1 ? `Confirm part 1 of ${Se.steps.length}` : "Confirm and return", () => void l.returnFunds("all"), "primary")), ut.push(ze);
    }
    const Is = Z2(p), is = W ? Is : null, va = ht(p, !!is), sx = va === "gift" || va === "arriving" || va === "new", Bd = is ? null : L.lines(c), _d = Bd && !L.claiming() ? Bd : [...Bd ?? [], ...D.banner(c, { bare: !!is || va === "gift" || va === "arriving" })], pl = ts && (D.pendingCode() || ["intro", "locked", "unsupported"].includes(p.step)) ? Ei(ts, D.pendingCode()) : [];
    is || (ut.unshift(..._d), ut.push(...W2(p)), ut.unshift(...pl)), p.solo && p.creditedTo && p.listening && !["intro", "off", "elsewhere", "loading"].includes(p.step) && ut.unshift(j("p", `This is ${St(p.creditedTo)}'s listening wallet. Plays and likes count for ${St(p.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...ut);
    const Md = document.querySelector(".ppp-switch");
    if (Md) {
      const Se = R.latest(), ze = p.slot > 0, vt = ["fund", "ready", "over"].includes(p.step) && (ze || !!Se);
      if (Md.hidden = !vt, vt) {
        const pn = (Pr, yl, ml, Dd) => {
          const Ia = bt("", Dd, "ppp-tab");
          return Ia.setAttribute("aria-pressed", String(ml)), Ia.append(j("span", Pr, "tt"), j("span", yl === void 0 ? "…" : `${to(yl).toLocaleString()} plays`, "ts")), Ia.disabled = !!p.busy, Ia;
        }, vc = ze ? ((rg = (ng = p.gift) == null ? void 0 : ng.player) == null ? void 0 : rg.title) ?? "Album" : Se.title, Ts = bt("View all albums" + (R.count() > 1 ? ` (${R.count()})` : ""), () => {
          if (hl()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Pr = document.querySelector(".ppp-shelf");
          Pr && (Pr.hidden = !1, Pr.open = !Pr.open, Ts.setAttribute("aria-expanded", String(Pr.open)), Pr.open && requestAnimationFrame(() => Pr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Ts.setAttribute("aria-expanded", String(!!((og = document.querySelector(".ppp-shelf")) != null && og.open))), Md.replaceChildren(
          pn("🎧 My player", ze ? (sg = p.likeFunds) == null ? void 0 : sg.balance : p.balance, !ze, () => {
            ze && l.openAlbum(0);
          }),
          pn("💿 " + vc, ze ? p.balance : void 0, ze, () => {
            !ze && Se && l.openAlbum(Se.slot);
          }),
          Ts
        );
      }
    }
    const Cs = R.render(p), Aa = document.querySelector(".ppp-shelf"), Ea = hl() ? document.getElementById("shelfBox") : null;
    if (Ea)
      R.count() > 6 ? Ea.dataset.many = "1" : delete Ea.dataset.many, Cs ? Ea.firstChild !== Cs && Ea.replaceChildren(Cs) : Ea.replaceChildren(), Aa && (Aa.hidden = !0), N(!!Cs);
    else if (Aa) {
      Aa.hidden = !Cs;
      const Se = Aa.querySelector("summary");
      Se && (Se.textContent = R.count() > 0 ? `♪ My albums (${R.count()})` : "♪ My albums");
      const ze = Aa.querySelector(".ppp-shelf-body");
      Cs && ze && !ze.contains(Cs) && ze.replaceChildren(Cs);
    }
    const kc = D.renderFold(c);
    if (s(".ppp-gifts").hidden = !kc, kc && !s(".ppp-gift-body").contains(kc) && s(".ppp-gift-body").replaceChildren(kc), kc && Ai) {
      Ai = !1;
      const Se = s(".ppp-gifts");
      Se.open = !0, requestAnimationFrame(() => Se.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Ls = document.querySelector("#ppp .ppp-featured"), gl = hl() ? document.getElementById("rackBox") : null, Ti = p.step === "ready" ? Me.render() : null;
    gl ? (Ti ? gl.firstChild !== Ti && gl.replaceChildren(Ti) : gl.replaceChildren(), Ls && (Ls.hidden = !0, Ls.firstChild && Ls.replaceChildren())) : Ls && (Ls.hidden = !Ti, Ti && Ls.firstChild !== Ti && Ls.replaceChildren(Ti));
    const Pd = document.querySelector("#ppp .ppp-release-in-slot");
    if (Pd) {
      const Se = ["off", "elsewhere", "unsupported"].includes(p.step) ? [] : ye.banner();
      Pd.hidden = !Se.length, Pd.replaceChildren(...Se);
    }
    const $a = document.querySelector("#ppp .ppp-release");
    if ($a) {
      const Se = ["off", "elsewhere", "unsupported"].includes(p.step) ? null : ye.fold();
      if ($a.hidden = !Se, Se) {
        const ze = document.activeElement instanceof HTMLElement && $a.contains(document.activeElement) ? document.activeElement : null, vt = ((ig = $a.querySelector(".ppp-release-songs")) == null ? void 0 : ig.scrollTop) ?? 0;
        (ag = $a.querySelector(".ppp-release-body")) == null || ag.replaceChildren(...Se);
        const pn = $a.querySelector(".ppp-release-songs");
        pn && vt && (pn.scrollTop = vt), ze && ze.isConnected && document.activeElement !== ze && ze.focus({ preventScroll: !0 });
      }
    }
    rx(p);
    const Hd = document.querySelector("#ppp .ppp-yours");
    if (Hd) {
      const Se = p.solo && !!p.listening && p.slot === 0 && ["fund", "ready"].includes(p.step);
      Hd.hidden = !Se;
      const ze = Hd.querySelector(".ppp-yours-body");
      if (Se && ze && ze.getAttribute("data-for") !== p.listening) {
        ze.setAttribute("data-for", p.listening);
        const vt = (Dd, ...Ia) => {
          const cg = j("details", "", "ppp-yours-item");
          return cg.append(j("summary", Dd), ...Ia), cg;
        }, pn = j("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        pn.append(j("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const vc = j("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Ts = j("p");
        Ts.append(Vn("Find a name at BNS One →", "https://bns.one"));
        const Pr = j("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), yl = j("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), ml = j("p");
        ml.append(Vn("See the giveaway →", "https://xtrata.xyz/giveaway")), ze.replaceChildren(
          vt("Give your player a name", pn, vc, j("p", p.listening, "ppp-addr-full"), Yr("copy-yours-address", "Copy my player’s code", () => l.snapshot().listening || "", "tiny", () => xt(l.snapshot())), Ts),
          vt("Link it to a wallet you already have", Pr),
          vt("Bring a friend in", yl, ml)
        );
      }
    }
    s(".ppp-body").replaceChildren(...nn), s(".ppp-actions").replaceChildren(...an), s(".ppp-actions2").replaceChildren(...Jn);
    const Od = p.busy || p.message || "", j0 = s(".ppp-msg"), Ud = Od && ut.some((Se) => (Se.textContent ?? "").startsWith(Od.replace(/[.✓\s]+$/, ""))) ? "" : Od, R0 = !Ud && !p.error ? p.notice : Y && !Ud ? p.error : "";
    j0.textContent = Ud || R0, j0.classList.toggle("is-warn", !!R0), s(".ppp-err").textContent = Y ? "" : p.error;
    const ix = p.entries.filter((Se) => Se.kind === "play");
    s(".ppp-recent").hidden = !p.entries.length, s(".ppp-recent-list").replaceChildren(...ix.slice(0, 5).map((Se) => {
      const ze = j("li"), vt = Se.status === "confirmed" ? "ok" : Se.status === "failed" ? "bad" : "warn";
      return ze.append(j("span", "", "d " + vt), j("span", ns(Se), "t"), j("span", Kn(Se.created), "ppp-mute")), Se.txid && ze.append(Vn("tx", _r(Se.txid))), ze;
    })), nx(p), s(".ppp-wallets").hidden = !(ro.childElementCount || Jn.length), $n(p), Yn(p), mt(p), s(".ppp-more").hidden = !nn.length;
    const z0 = s(".ppp-history");
    z0.hidden = !p.entries.length, p.entries.length && po(), z0.replaceChildren(j("summary", `All activity (${p.entries.length})`), ...p.entries.slice(0, 20).map((Se) => {
      const ze = j("div", "", "ppp-row"), vt = Se.kind === "play" ? [j("span", ns(Se), "ppp-song"), j("span", ` · ${ao(BigInt(Se.amount))} STX to ${St(Se.recipient)}`, "ppp-mute")] : Se.kind === "like" ? [j("span", `${Se.liked ? "♥ Liked" : "Unliked"} ${ns(Se)}`, "ppp-song"), j("span", ` · for ${p.linked ? St(p.linked) : "this listening wallet"}`, "ppp-mute")] : [j("span", `Returned ${ao(BigInt(Se.amount))} STX`, "ppp-song"), j("span", ` to ${St(Se.recipient)}`, "ppp-mute")];
      return ze.append(
        j("span", bc[Se.status] || Se.status, "ppp-status " + (vs[Se.status] || "")),
        ...vt,
        j("span", ` · ${new Date(Se.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), Se.txid && ze.append(Vn("tx ↗", _r(Se.txid))), ze;
    })), J == null || J.render(is ? Td(p, is, [...pl, ..._d]) : null), He(p, !!is, sx ? [...pl, ..._d] : pl, va), tx(p, !!is || !!(oe != null && oe.showing())), ox(p, is), We.isOpen() && We.refresh(), B0();
    const V0 = (Is == null ? void 0 : Is.mode) === "open" ? null : le(p);
    ae == null || ae.render((Is == null ? void 0 : Is.mode) === "open" ? Td(p, Is, []) : V0 ? { ...Td(p, { mode: "open", player: V0 }, []), plays: p.balance === void 0 ? null : p.playsLeft } : null);
  }
  function hl() {
    const c = document.documentElement;
    return c.hasAttribute("data-skin") && !c.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Z2(c) {
    var p;
    if (["off", "elsewhere", "not-invited"].includes(c.step)) return null;
    if (c.slot > 0 && ((p = c.gift) != null && p.player) && ["fund", "ready", "over", "link", "loading"].includes(c.step))
      return c.root && _e({ root: c.root, slot: c.slot, player: c.gift.player }), { mode: "open", player: c.gift.player };
    const h = D.incomingAlbum();
    if (h) return { mode: "arrive", player: h.player, from: h.from, offered: h.plays };
    const m = Ce();
    return m && (c.step === "locked" || pe && c.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const Q2 = (c, h, m, p, Y) => `/awards/${c.id}#${new URLSearchParams({ n: String(h), a: m, ...Y ? { b: Y } : {}, p: String(p), s: $w(vm, h, m) })}`;
  function ex(c) {
    const h = c.award;
    return !h || !["ready", "fund", "over", "link"].includes(c.step) ? null : h.claimTx ? Ne ? "making" : null : h.state === "claimed" ? Ne && h.inscription !== void 0 ? "yours" : null : h.state !== "ready" || et || c.step === "link" && Ie !== "have" ? null : Ie === "making" || Ie === "yours" ? "ready" : Ie;
  }
  function tx(c, h) {
    if (!P) return;
    const m = c.award, p = m != null && m.cls && Wl(m.cls) ? Vi(m.cls) : null, Y = c.slot === 0 ? c.listening : c.root, ge = h || !m || !p || !Y || m.number === void 0 ? null : ex(c);
    if (!ge || !m || !p || !Y) {
      P.render(null, h);
      return;
    }
    ge === "have" && c.linked && !Xt && (Xt = !0, l.awardRefresh());
    const Le = typeof m.name == "string" && m.name ? m.name : null, Oe = [];
    c.error && Oe.push(j("p", c.error, "ppp-warn"));
    const pt = (en) => {
      Ie = en, en === "name" && (Ne = !0), xt(l.snapshot());
    };
    P.render({
      screen: ge,
      tier: p,
      number: m.number,
      need: m.need ?? 0,
      player: Y,
      name: m.name,
      inscription: m.inscription,
      art: ge === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : Q2(p, m.number, Y, m.need ?? 0, Le),
      claimLink: m.claimTx ? _r(m.claimTx) : void 0,
      status: Oe,
      asking: !!c.busy || c.armed,
      busy: !!c.busy,
      main: c.main ? St(c.main) : null,
      canLink: c.step === "link",
      linked: !!c.linked,
      copyAddress: () => Yr("award-player-address", "Copy my player’s address", () => Y, "tiny", () => xt(l.snapshot())),
      go: pt,
      claim: (en) => {
        Ne = !0, l.claimAward(en);
      },
      refresh: () => void l.awardRefresh(),
      connect: () => {
        var en;
        return (en = document.getElementById("radio-wallet-connect")) == null ? void 0 : en.click();
      },
      link: () => void l.link(),
      later: () => {
        et = !0;
        try {
          localStorage.setItem(ce, String(Date.now()));
        } catch {
        }
        xt(l.snapshot());
      },
      done: () => {
        Ne = !1, Ie = "ready", xt(l.snapshot());
      }
    }, h);
  }
  function nx(c) {
    const h = document.querySelector("#ppp .ppp-paid");
    if (!h) return;
    const m = document.documentElement, p = c.entries.filter((Oe) => Oe.kind === "play" && !["failed", "cancelled"].includes(Oe.status)), Y = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && p.length > 0;
    if (Mr = Y, h.hidden = !Y, !Y) {
      h.replaceChildren();
      return;
    }
    po();
    const ge = j("ol");
    for (const Oe of p.slice(0, Ss ? Sa : vi)) {
      const { title: pt, artist: en } = hr(Oe.song, Oe), Ct = pt || `Song #${Oe.song}`, kt = j("li", "", "ppp-paid__row"), Lt = j("span", "", "ppp-paid__art"), ot = vo(String(Oe.song));
      if (ot) {
        const wt = document.createElement("img");
        wt.src = ot, wt.alt = "", wt.decoding = "async", Lt.append(wt);
      } else
        Lt.textContent = "♪", Lt.setAttribute("aria-hidden", "true");
      const Yt = j("span", "", "ppp-paid__t");
      if (Yt.append(j("b", Ct), j("span", [en, _o(Oe.created)].filter(Boolean).join(" · "))), kt.append(Lt, Yt), Oe.status === "confirmed" && Oe.txid) {
        const wt = Vn("Receipt", _r(Oe.txid));
        wt.className = "ppp-paid__r", wt.setAttribute("aria-label", `Receipt for ${Ct}`), kt.append(wt);
      } else kt.append(j("span", Oe.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ge.append(kt);
    }
    const Le = [j("h4", "Who you have paid"), ge];
    if (p.length > vi) {
      const Oe = bt(Ss ? "Show fewer" : `Show more (${Math.min(p.length, Sa) - vi})`, () => {
        Ss = !Ss, xt(l.snapshot());
      }, "ppp-paid__more");
      Le.push(Oe);
    }
    Le.push(j("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), h.replaceChildren(...Le);
  }
  let C0 = !1;
  function rx(c) {
    var Lt;
    const h = document.querySelector("#ppp .ppp-award");
    if (!h) return;
    const m = c.award, p = c.slot === 0 ? c.listening : c.root, Y = m != null && m.cls && Wl(m.cls) ? Vi(m.cls) : null, ge = !!m && !!Y && !!p && ["ready", "fund", "over"].includes(c.step) && !(m.state === "unavailable" && m.number === void 0);
    if (h.hidden = !ge, !ge || !m || !Y || !p) {
      h.replaceChildren();
      return;
    }
    const Le = JSON.stringify([m, p, !!c.busy]);
    if (h.getAttribute("data-sig") === Le) return;
    h.setAttribute("data-sig", Le);
    const Oe = (ot) => {
      const Yt = j("p", "", "ppp-award__h");
      return Yt.append(j("b", `${Y.mark} Music Hero award`), j("span", ot)), Yt;
    }, pt = `No. ${String(m.number ?? 0).padStart(4, "0")}`, en = (ot) => {
      const Yt = j("div", "", "ppp-award__art"), wt = document.createElement("iframe");
      return wt.src = ot, wt.title = `${Y.name} record`, wt.setAttribute("sandbox", "allow-scripts"), wt.setAttribute("loading", "lazy"), Yt.append(wt), Yt;
    }, Ct = [];
    let kt = null;
    if (m.state === "claimed") {
      kt = j("details", "", "ppp-award__fold"), kt.open = C0, kt.ontoggle = () => {
        C0 = kt.open;
      };
      const ot = j("summary");
      if (ot.append(Oe(`${Y.name} record · ${pt}`)), kt.append(ot), m.inscription !== void 0 && Ct.push(en(`/i/${m.inscription}`)), Ct.push(j("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${Y.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const Yt = j("p");
        Yt.append(Vn("Open it full screen ↗", `/i/${m.inscription}`)), Ct.push(Yt);
      }
      if (m.sendTx) {
        const Yt = j("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Yt.append(Vn("View", _r(m.sendTx))), Ct.push(Yt);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const Yt = j("details", "", "ppp-award__send"), wt = document.createElement("input");
        wt.type = "text", wt.placeholder = "SP… address to send it to", wt.autocomplete = "off", wt.spellcheck = !1, wt.setAttribute("aria-label", "Address to send your record to");
        const _n = bt("Send my record…", () => void l.sendAward(wt.value), "");
        _n.disabled = !!c.busy, Yt.append(
          j("summary", "Send this record to someone"),
          j("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          wt,
          _n
        ), Ct.push(Yt);
      }
    } else if (m.claimTx) {
      Ct.push(Oe(`${Y.name} record · ${pt}`));
      const ot = j("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      ot.append(Vn("View", _r(m.claimTx))), Ct.push(ot);
    } else if (m.state === "ready") {
      Ct.push(Oe(`${Y.name} record · ${pt}`));
      const ot = typeof m.name == "string" && m.name ? m.name : null, Yt = new URLSearchParams({ n: String(m.number), a: p, ...ot ? { b: ot } : {}, p: String(m.need), s: $w(vm, m.number, p) });
      Ct.push(en(`/awards/${Y.id}#${Yt}`)), Ct.push(j("p", `Your ${Y.name} record is ready. You have paid artists for ${(Lt = m.need) == null ? void 0 : Lt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const wt = j("div", "", "ppp-award__row");
      ot ? (Ct.push(j("p", `Its plaque will carry ${ot} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), wt.append(bt("Claim my record", () => {
        Ne = !0, l.claimAward("auto");
      }, "primary"), bt("Use my address only", () => {
        Ne = !0, l.claimAward("none");
      }, "quiet"))) : m.name === null ? (Ct.push(j("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), wt.append(bt("Claim my record", () => {
        Ne = !0, l.claimAward("none");
      }, "primary"), bt("Check for a name again", () => void l.awardRefresh(), "quiet"))) : (Ct.push(j("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), wt.append(bt("Check for a name again", () => void l.awardRefresh(), "primary"), bt("Claim with my address only", () => void l.claimAward("none"), "quiet"))), wt.querySelectorAll("button").forEach((_n) => {
        _n.disabled = !!c.busy;
      }), Ct.push(wt, j("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Ct.push(Oe(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const ot = j("div", "", "ppp-award__bar"), Yt = document.createElement("i");
      Yt.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, ot.append(Yt);
      const wt = m.need - m.have;
      Ct.push(ot, j("p", `${wt.toLocaleString()} more ${wt === 1 ? "play" : "plays"} and your ${Y.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ct.push(Oe(`${Y.name} record · ${pt}`)), Ct.push(j("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    kt ? (kt.append(...Ct), h.replaceChildren(kt)) : h.replaceChildren(...Ct);
  }
  function ox(c, h) {
    var Oe;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!h && (P != null && P.showing()) && ((Oe = c.award) != null && Oe.cls) && Wl(c.award.cls) && (c.busy || c.armed)) {
      const pt = Vi(c.award.cls), en = j("span", "", "ppp-skin__t");
      en.append(j("b", `${pt.name} record · No. ${String(c.award.number ?? 0).padStart(4, "0")}`), j("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(j("span", pt.mark, "ppp-skin__art ppp-skin__art--none"), en);
      return;
    }
    const p = !!h && (!!c.busy || c.armed);
    if (m.hidden = !p, !p || !h) {
      m.replaceChildren();
      return;
    }
    const Y = Oa(h.player.cover), ge = Y ? j("img", "", "ppp-skin__art") : j("span", "♪", "ppp-skin__art ppp-skin__art--none");
    Y && (ge.src = Y, ge.alt = "");
    const Le = j("span", "", "ppp-skin__t");
    Le.append(j("b", h.player.title), j("span", h.mode === "arrive" && h.from ? `A gift from ${h.from}` : h.player.subtitle || "Your album")), m.replaceChildren(ge, Le);
  }
  function Td(c, h, m) {
    var pt, en, Ct, kt, Lt;
    const p = !!c.busy || c.armed, Y = [...m];
    c.depositPending && c.arrival && Y.push(Cd(c.arrival)), c.error ? Y.push(j("p", c.error, c.error === qu ? "ppp-warn" : "ppp-bad")) : c.message && !p ? Y.push(j("p", c.message, "ppp-cyan")) : c.notice && Y.push(j("p", c.notice, "ppp-warn")), h.mode === "open" && jt && ((pt = c.likeFunds) != null && pt.album) && c.likeFunds.low && !c.likeFunds.pending && Y.push(j("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ge = "Kept on this device with Face ID or your passkey. No app or account needed.", Le = null, Oe = null;
    if (h.mode === "locked")
      Le = { label: "Continue listening", run: () => {
        pe = Ce(), l.unlock();
      } }, Oe = { label: "Use a different passkey", run: () => {
        pe = null, l.unlock(!0);
      } };
    else if (h.mode === "arrive")
      if (c.step === "intro" && cu($t) && $t.album === h.player.id) {
        const ot = window.XtrataRadio, Yt = Ur(h.player)[0], wt = $t.phase === "playing";
        Le = { label: wt && !!((Ct = (en = ot == null ? void 0 : ot.getState) == null ? void 0 : en.call(ot)) != null && Ct.playing) ? "Pause" : wt ? "Carry on" : "Play the first song", run: () => {
          var lt, Wt;
          wt ? (lt = ot == null ? void 0 : ot.playPause) == null || lt.call(ot) : Yt && ((Wt = ot == null ? void 0 : ot.playToken) == null || Wt.call(ot, Yt.id));
        } }, Oe = { label: "Make my player and hear it all", run: () => void l.create() }, ge = "The first song is free. Nothing to set up yet.";
      } else if (c.step === "intro") {
        const ot = $t.phase === "done" && $t.album === h.player.id;
        ot && !Y.length && Y.push(j("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Le = { label: ot ? "Keep listening" : "Open album", run: () => void l.create() }, Oe = { label: "I've used Xtrata Music here before", run: () => void l.unlock(!0) };
      } else c.step === "locked" ? (Le = { label: "Open album", run: () => void l.unlock() }, Oe = { label: "Use a different passkey", run: () => void l.unlock(!0) }) : c.step === "unsupported" ? Y.push(j("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : Y.length || Y.push(j("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: h.mode,
      player: h.player,
      from: h.from,
      offered: h.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: h.mode === "arrive" && c.step === "intro" ? 1 : void 0,
      plays: h.mode === "open" ? c.balance === void 0 ? null : c.giftPlays : void 0,
      playsComing: c.depositPending,
      status: Y,
      primary: Le,
      secondary: Oe,
      hint: Le ? ge : void 0,
      asking: p,
      busy: !!c.busy,
      myPlays: Es(c),
      topUps: wu,
      canMake: !!((Lt = (kt = c.gate) == null ? void 0 : kt.gifts) != null && Lt.admin)
    };
  }
  const $s = document.getElementById("findBox"), L0 = document.getElementById("findBody"), xc = $s && L0 ? G_(L0, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((c) => c.ok ? c.json() : Promise.reject(new Error("catalogue unavailable"))).then((c) => R_(c == null ? void 0 : c.tracks, (h, m) => ({ title: Xm(h, jr(m.title) ? "" : m.title), artist: zm(h, m.artist || "") }))),
    play: (c) => {
      var h, m;
      (m = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || m.call(h, c);
    },
    current: () => {
      var h, m, p, Y;
      const c = Number((Y = (p = (m = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : m.call(h)) == null ? void 0 : p.nowPlaying) == null ? void 0 : Y.tokenId);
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
    liked: (c) => N0().has(c),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => A(0)
  }) : null;
  $s == null || $s.addEventListener("toggle", () => {
    $s.open && (xc == null || xc.load());
  });
  let T0 = "";
  const N0 = () => {
    var h, m, p;
    const c = (p = (m = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : m.call(h)) == null ? void 0 : p.likes;
    return new Set(Array.isArray(c) ? c.map((Y) => Number(Y == null ? void 0 : Y.tokenId)).filter(Number.isSafeInteger) : []);
  }, B0 = () => {
    var h, m, p, Y, ge;
    if (!xc || !($s != null && $s.open)) return;
    const c = `${!!((h = l.snapshot().albumLock) != null && h.locked)}|${((ge = (Y = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m)) == null ? void 0 : Y.nowPlaying) == null ? void 0 : ge.tokenId) ?? ""}|${[...N0()].sort((Le, Oe) => Le - Oe).join(",")}`;
    c !== T0 && (T0 = c, xc.refresh());
  }, Nd = /* @__PURE__ */ new Map();
  let _0 = !1, M0 = "";
  const P0 = () => {
    const c = window.XtrataRadio;
    return c != null && c.subscribe ? (c.subscribe((h) => {
      const m = h == null ? void 0 : h.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && Nd.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const p = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
      if (p !== M0 && (M0 = p, Me.render(), Ft()), B0(), se) {
        const Y = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(h != null && h.playing)}`;
        Y !== be && (be = Y, xt(l.snapshot()));
      }
      if (cu($t)) {
        const Y = !!(h != null && h.playing);
        hn({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: Y, at: Date.now() }), Y !== _0 && (_0 = Y, xt(l.snapshot()));
      }
    }), !0) : !1;
  };
  if (!P0()) {
    const c = setInterval(() => {
      P0() && clearInterval(c);
    }, 500);
    setTimeout(() => clearInterval(c), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (c) => {
    const h = c.detail;
    if (cu($t) && hn({ kind: "listened", at: Date.now() }), h && Number.isSafeInteger(h.song) && typeof h.id == "string" && /^[0-9a-f]{32}$/.test(h.id)) {
      po();
      const m = hr(h.song, Nd.get(h.song));
      l.onListened({ song: h.song, id: h.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void l.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || l.refresh();
  }), setInterval(() => {
    !document.hidden && (t || l.snapshot().step !== "off") && l.refresh();
  }, 15e3), l.refresh();
}
const oM = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", sM = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, iM = () => sM() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, aM = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, cM = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', Y2 = class {
  constructor(e) {
    B5(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && ZE(e), this.callback(ld(e));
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
    const e = iM(), t = aM(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return Bt("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, Bt("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), Bt("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, Bt("div", { class: "flex flex-col space-y-[10px]" }, Bt("div", { class: "flex items-center" }, Bt("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), Bt("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, Bt("span", { class: "sr-only" }, "Close popup"), Bt("img", { src: oM }))), r ? Bt("p", null, "Select the wallet you want to connect to.") : Bt("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && Bt("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && Bt("div", { class: "mt-6" }, Bt("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), Bt("ul", { class: "space-y-3" }, this.installedProviders.map((o) => Bt("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Bt("div", { class: "aspect-square basis-9 overflow-hidden" }, Bt("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Bt("div", { class: "flex-1" }, Bt("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Bt("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), Bt("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && Bt("div", { class: "mt-6" }, r ? Bt("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : Bt("div", { class: "mb-5 flex justify-between" }, Bt("p", { class: "text-sm font-medium" }, "Recommended wallets"), Bt("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, Bt("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, Bt("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), Bt("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), Bt("p", null, "What is a wallet? ", Bt("span", { class: "align-text-bottom text-[9px]" }, "↗")))), Bt("ul", { class: "space-y-3" }, n.map((o) => Bt("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Bt("div", { class: "aspect-square basis-9 overflow-hidden" }, Bt("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Bt("div", { class: "flex-1" }, Bt("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Bt("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && Bt("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return h5(this);
  }
};
Y2.style = cM;
const lM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: Y2
}, Symbol.toStringTag, { value: "Module" }));

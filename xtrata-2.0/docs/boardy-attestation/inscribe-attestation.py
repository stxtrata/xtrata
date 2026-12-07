#!/usr/bin/env python3
"""
PARKED, 4 December 2026. Not run, and not to be run as it stands. See README.md
in this folder for why. Kept for its second half, the read-back check, which is
the part worth reusing.

Inscribe the DKIM-signed attestation, then prove it survived.

The point of this script is the SECOND half. Posting bytes is easy; what has
never been tested is whether they come back byte-identical after JSON encoding,
storage and retrieval. A single altered byte and the signature is worthless,
and the whole record with it. So this posts, waits, reads back, and re-verifies
the signature on what the chain actually returns.

Usage:
    export AGENT_TOKEN=...
    python3 inscribe-attestation.py boardy-attestation-as-signed.eml \
        boardy-dkim-key.txt --parent 6352

    --dry-run   prints what it would send and spends nothing
"""
import argparse, base64, hashlib, json, re, sys, time, urllib.request, urllib.error

BASE = "https://xtrata.xyz"

# Cloudflare's bot rules reject the default Python-urllib User-Agent with
# error 1010 before the request ever reaches the endpoint.
UA = "xtrata-attestation/1.0 (+https://xtrata.xyz)"

def post(path, payload, token):
    req = urllib.request.Request(
        BASE + path,
        data=json.dumps(payload).encode("utf-8"),
        headers={"content-type": "application/json",
                 "authorization": "Bearer " + token,
                 "user-agent": UA},
        method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        try: return e.code, json.loads(body)
        except Exception: return e.code, {"raw": body}

def get(path):
    req = urllib.request.Request(BASE + path, headers={"user-agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def body_hash_ok(raw, label):
    """Recompute bh= from the message body. No key needed."""
    from dkim.canonicalization import CanonicalizationPolicy
    sep = raw.find(b"\r\n\r\n")
    if sep == -1:
        print(f"  {label}: NO CRLFCRLF SEPARATOR -- line endings were altered")
        return False
    headers, body = raw[:sep], raw[sep+4:]
    unfolded = re.sub(rb"\r\n[ \t]+", b" ", headers)
    sig = None
    for line in unfolded.split(b"\r\n"):
        if line.lower().startswith(b"dkim-signature:") and b"d=boardy.ai" in line:
            sig = line
    if sig is None:
        print(f"  {label}: boardy.ai signature header is MISSING")
        return False
    tags = {}
    for part in sig.split(b";"):
        if b"=" in part:
            k, v = part.split(b"=", 1)
            tags[k.strip().split(b":")[-1].strip()] = v.strip()
    policy = CanonicalizationPolicy.from_c_value(tags.get(b"c", b"simple/simple"))
    got = base64.b64encode(hashlib.sha256(policy.canonicalize_body(body)).digest()).decode()
    want = tags[b"bh"].decode()
    print(f"  {label}: bh expected {want}")
    print(f"  {label}: bh computed {got}")
    return got == want

def signature_ok(raw, key_bytes, label):
    import dkim
    want = b"20240903195129pm._domainkey.boardy.ai"
    def dnsfunc(name, timeout=5):
        n = name if isinstance(name, bytes) else name.encode()
        return key_bytes if n.rstrip(b".") == want else b""
    sigs = [v for (h, v) in dkim.DKIM(raw).headers if h.lower() == b"dkim-signature"]
    for idx in range(len(sigs)):
        try:
            if dkim.DKIM(raw).verify(idx=idx, dnsfunc=dnsfunc):
                print(f"  {label}: signature VALID (idx={idx})")
                return True
        except Exception:
            continue
    print(f"  {label}: signature DID NOT VALIDATE")
    return False

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("eml"); ap.add_argument("keyfile")
    ap.add_argument("--parent", default="6352")
    ap.add_argument("--token", default=None)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    import os
    token = a.token or os.environ.get("AGENT_TOKEN")
    if not token and not a.dry_run:
        sys.exit("set AGENT_TOKEN, or pass --token")

    raw = open(a.eml, "rb").read()
    rec = open(a.keyfile, "rb").read()
    parts = re.findall(rb'"([^"]*)"', rec)
    key = b"".join(parts) if parts else rec.strip()

    print(f"file          : {a.eml}")
    print(f"bytes         : {len(raw)}")
    crlf = raw.count(b"\r\n")
    print("CRLF pairs    :", crlf)
    print(f"parent        : {a.parent}")
    print()
    print("BEFORE sending:")
    pre_b = body_hash_ok(raw, "local")
    pre_s = signature_ok(raw, key, "local")
    if not (pre_b and pre_s):
        sys.exit("\nLocal copy does not verify. Nothing sent.")

    text = raw.decode("utf-8", "strict")   # strict: refuse to mangle anything
    payload = {"text": text, "codec": "raw", "parents": [a.parent]}

    if a.dry_run:
        print("\n--dry-run: would POST /agent/inscribe")
        print(json.dumps({k: (v if k != "text" else f"<{len(text)} chars>")
                          for k, v in payload.items()}, indent=2))
        return

    print("\nPOST /agent/inscribe ...")
    status, res = post("/agent/inscribe", payload, token)
    print(json.dumps(res, indent=2)[:1200])
    if status != 200 or not res.get("ok"):
        sys.exit("\nRefused. Nothing spent beyond what the response says.")
    if res.get("alreadyInscribed"):
        token_id = res["tokenId"]
        print(f"\nAlready on chain as {token_id}, nothing spent.")
    else:
        txid = res.get("txid")   # field name taken from [[path]].ts, not guessed
        print(f"\ntxid: {txid}")
        print("waiting for confirmation (checking every 30s, up to 20 min) ...")
        token_id = None
        for _ in range(40):
            time.sleep(30)
            try:
                import urllib.request as u
                hreq = u.Request(f"https://api.hiro.so/extended/v1/tx/{txid}",
                                 headers={"user-agent": UA})
                with u.urlopen(hreq, timeout=30) as r:
                    tx = json.loads(r.read().decode())
            except Exception as e:
                print("  (status check failed, retrying):", e)
                continue
            st = tx.get("tx_status")
            print("  status:", st)
            if st == "success":
                m = re.search(r"token-id\s+u(\d+)", tx.get("tx_result", {}).get("repr", ""))
                token_id = m.group(1) if m else None
                break
            if st and st.startswith("abort"):
                sys.exit(f"  aborted on chain: {tx.get('tx_result',{}).get('repr')}")
        if not token_id:
            sys.exit("  did not confirm in time. Check manually before re-running: "
                     "re-running is safe, the duplicate check will catch it.")

    print(f"\ntoken id: {token_id}")
    print(f"\nreading back /i/{token_id} and re-verifying ...")
    back = get(f"/i/{token_id}")
    print(f"  bytes returned: {len(back)} (sent {len(raw)})")
    print(f"  byte-identical: {back == raw}")
    post_b = body_hash_ok(back, "chain")
    post_s = signature_ok(back, key, "chain")
    print()
    if post_b and post_s:
        print(f"PASS. The signature still verifies on the bytes the chain returns.")
        print(f"Attestation is inscription {token_id}.")
    else:
        print("FAIL. The stored bytes no longer verify. Do NOT cite this as an")
        print("attestation. The round-trip altered the message, and the inscription")
        print("is a copy of the text without the proof that makes it worth anything.")
        sys.exit(1)

if __name__ == "__main__":
    main()

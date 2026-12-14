#!/usr/bin/env python3
# Contiguous-block driver around oracle.py (first-block PBKDF2-HMAC-SHA256 iter=600000 + AES-256-CBC).
# Env: CAND_FILE, BLOCK_START, BLOCK_LEN, SALT_HEX, C0_HEX
# Prints per-worker CHECKPOINT lines so a block can be resumed from the last committed offset.
import os, sys, time, multiprocessing as mp
import oracle

def worker(args):
    lines, salt, c0, base_idx, ck_every = args
    t0 = time.time(); n = 0; hit = None; hitidx = None
    for j, pw in enumerate(lines):
        n += 1
        if oracle.check(pw.encode('utf-8', 'surrogateescape'), salt, c0):
            hit = pw; hitidx = base_idx + j; break
        if n % ck_every == 0:
            el = time.time() - t0
            print(f"CHECKPOINT base={base_idx} tried={n} next_idx={base_idx+n} elapsed={el:.0f}s rate={n/el if el else 0:.2f}/s", flush=True)
    return (n, time.time() - t0, hit, hitidx)

def main():
    cand = os.environ.get('CAND_FILE', 'cands.txt')
    start = int(os.environ['BLOCK_START'])
    length = int(os.environ['BLOCK_LEN'])
    salt = bytes.fromhex(os.environ['SALT_HEX'])
    c0 = bytes.fromhex(os.environ['C0_HEX'])
    lines = []
    with open(cand, errors='surrogateescape') as f:
        for i, ln in enumerate(f):
            if i < start:
                continue
            if i >= start + length:
                break
            s = ln.rstrip('\n')
            if s:
                lines.append(s)
    nproc = min(mp.cpu_count() or 1, 8)
    ck_every = max(200, len(lines) // 20 // max(1, nproc) + 1)
    print(f"BLOCK start={start} len={length} cands_in_block={len(lines)} nproc={nproc} ck_every={ck_every}", flush=True)
    chunks = [(lines[i::nproc], salt, c0, start + i, ck_every) for i in range(nproc)]
    t0 = time.time(); tried = 0; hit = None; hitidx = None
    with mp.Pool(nproc) as pool:
        for n, dt, h, hi in pool.imap_unordered(worker, chunks):
            tried += n
            if h:
                hit = h; hitidx = hi
                print(f"HIT block_start={start} passphrase={h!r} idx={hi}", flush=True)
    el = time.time() - t0
    rate = tried / el if el > 0 else 0
    print(f"RESULT block_start={start} len={length} tried={tried} elapsed={el:.1f}s cand_per_sec={rate:.2f} HIT={hit!r} hit_idx={hitidx!r} next_idx={start+len(lines)}", flush=True)

if __name__ == '__main__':
    main()

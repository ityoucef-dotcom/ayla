"""Record every sentence piece of the app with natural neural voices (Microsoft Edge voices, via edge-tts).

    py -m pip install edge-tts
    py tools/record.py            # records the pieces in tools/phrases.json that have no file yet

Pieces come from tools/phrases.html (run it on the local server first). Output: audio/<key>.mp3 + audio/index.json.
Already-recorded pieces are skipped, so after adding sentences only the new ones are recorded.
"""
import asyncio
import json
import os
import sys

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, "audio")
VOICES = {"ar": "ar-SA-ZariyahNeural", "en": "en-US-JennyNeural"}
RATE = {0: "-5%", 1: "-35%"}  # normal, slow (Listen & Write "say it slowly")


# behind a company proxy? set HTTPS_PROXY and it is used
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or None


async def record(item, sem, stats):
    path = os.path.join(AUDIO, item["k"] + ".mp3")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        stats["skip"] += 1
        return
    async with sem:
        for attempt in range(4):
            try:
                tts = edge_tts.Communicate(item["t"], VOICES[item["l"]], rate=RATE[item["s"]], proxy=PROXY)
                await tts.save(path + ".part")
                os.replace(path + ".part", path)
                stats["ok"] += 1
                if stats["ok"] % 100 == 0:
                    print(f"  {stats['ok']} recorded…", flush=True)
                return
            except Exception as e:  # network hiccup: wait and try again
                err = e
                await asyncio.sleep(2 + attempt * 3)
        stats["fail"].append(f"{item['l']} {item['t']}: {err}")


async def main():
    items = json.load(open(os.path.join(ROOT, "tools", "phrases.json"), encoding="utf-8"))
    os.makedirs(AUDIO, exist_ok=True)
    stats = {"ok": 0, "skip": 0, "fail": []}
    sem = asyncio.Semaphore(int(sys.argv[1]) if len(sys.argv) > 1 else 6)
    await asyncio.gather(*(record(it, sem, stats) for it in items))
    keys = sorted(f[:-4] for f in os.listdir(AUDIO) if f.endswith(".mp3"))
    json.dump(keys, open(os.path.join(AUDIO, "index.json"), "w", encoding="utf-8"), separators=(",", ":"))
    print(f"recorded {stats['ok']}, already had {stats['skip']}, failed {len(stats['fail'])}; index has {len(keys)} clips")
    for f in stats["fail"][:20]:
        print("  FAIL", f)


if __name__ == "__main__":
    asyncio.run(main())

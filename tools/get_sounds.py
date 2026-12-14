# Downloads the real sounds listed in tools/sounds.json from Wikimedia Commons, cuts each to a short clip and
# writes audio/sfx/<key>.mp3, audio/sfx/index.json and audio/sfx/CREDITS.md. Needs Python 3, numpy and ffmpeg.
# usage (from the repo folder):  python tools/get_sounds.py
# Sounds already in audio/sfx are kept. Wikimedia limits fast downloads, so it goes slowly.
# downloads each file (slowly), then: start at the first sound, keep `len` s (default 3), fade out, even loudness, mono mp3
import json, os, subprocess, sys, time, urllib.request, urllib.error, urllib.parse
import numpy as np

def loudest(src, ln):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout
    a = np.frombuffer(pcm, np.int16).astype(np.float32)
    if len(a) < 8000 * ln: return 0.0
    e = np.convolve(a * a, np.ones(800), 'valid')[::400]  # 0.1 s energy every 0.05 s
    w = int(ln / 0.05); c = np.convolve(e, np.ones(w), 'valid')
    i = int(np.argmax(c)); return max(0.0, i * 0.05 - 0.1)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
picks = json.load(open(os.path.join(ROOT, 'tools', 'sounds.json'), encoding='utf-8')); out = os.path.join(ROOT, 'audio', 'sfx')
raw = os.path.join(ROOT, 'tools', 'sfx-raw'); os.makedirs(raw, exist_ok=True); os.makedirs(out, exist_ok=True)
UA = {'User-Agent': 'KidsLearningApp/1.0 (educational, non-commercial)'}
for k, p in picks.items():
    if os.path.exists(os.path.join(out, k + '.mp3')) or not p.get('url'): continue
    url = p['url'].split('?')[0]
    src = os.path.join(raw, k + os.path.splitext(urllib.parse.urlparse(url).path)[1])
    while not os.path.exists(src):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
            open(src, 'wb').write(data)
        except urllib.error.HTTPError as e:
            w = int(e.headers.get('retry-after') or 60) + 5; print(f'  {k}: wait {w}s', flush=True); time.sleep(w)
        time.sleep(20)
    ln = float(p.get('len', 3)); st = float(p.get('start', -1))
    if st < 0: st = loudest(src, ln)
    lead = f'atrim=start={st}:duration={ln},asetpts=PTS-STARTPTS,'
    af = f'{lead}afade=t=in:d=0.03,afade=t=out:st={max(0, ln - 0.4)}:d=0.4,loudnorm=I=-16:TP=-1.5'
    dst = os.path.join(out, k + '.mp3')
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', af, '-ac', '1', '-ar', '44100', '-b:a', '64k', dst], capture_output=True, text=True)
    dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst], capture_output=True, text=True).stdout.strip()
    print(k, 'ok' if r.returncode == 0 else r.stderr[:200], dur, os.path.getsize(dst) if os.path.exists(dst) else 0, flush=True)

# ---- index and credits
import re
keys = sorted(f[:-4] for f in os.listdir(out) if f.endswith('.mp3'))
json.dump(keys, open(os.path.join(out, 'index.json'), 'w'))
lines = ['# Sound credits', '',
         'Sounds used in the app. Recordings come from [Wikimedia Commons](https://commons.wikimedia.org), the Oculus Audio Pack and',
         'sfx-kit; each was shortened, faded out, converted to mono MP3 and set to an even loudness, and keeps its original licence.',
         'Sirens, horns, bells, engines and a few simple calls were made from scratch by tools/make_sounds.py.', '',
         '| Sound | Original file | Author | Licence |', '|---|---|---|---|']
for k in keys:
    p = picks.get(k)
    if not p: continue
    title = p['title'][5:].replace('|', '\\|')
    artist = re.sub(r'\s+', ' ', p.get('artist') or 'unknown').replace('|', '\\|').strip() or 'unknown'
    lines.append(f"| {k} | [{title}]({p['page']}) | {artist} | {p['lic']} |")
lines += ['', 'CC BY / CC BY-SA licences: https://creativecommons.org/licenses/ — the shortened sounds are shared under the same licence as each original.', '']
open(os.path.join(out, 'CREDITS.md'), 'w', encoding='utf-8').write('\n'.join(lines))
print(len(keys), 'sounds:', ' '.join(keys))

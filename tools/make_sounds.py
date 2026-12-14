# Makes the sound effects that are easy to build from tones (sirens, horns, bells, engines, a few simple animal
# calls) as audio/sfx/<key>.mp3. They are made from scratch here, so they are free of any copyright.
# Needs Python 3, numpy and ffmpeg.   usage (from the repo folder):  python tools/make_sounds.py
import os, subprocess, wave
import numpy as np

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'audio', 'sfx')
rng = np.random.default_rng(7)


def t_(d): return np.arange(int(SR * d)) / SR


def osc(freq, d, harm=(1,), phase=0.0):
    """tone whose pitch may change over time (freq: number or array); harm = loudness of each harmonic"""
    f = np.broadcast_to(np.asarray(freq, float), (int(SR * d),))
    ph = 2 * np.pi * np.cumsum(f) / SR + phase
    return sum(a * np.sin((i + 1) * ph) for i, a in enumerate(harm) if a)


def env(n, a=0.01, r=0.05):
    e = np.ones(n); A = max(1, int(SR * a)); R = max(1, int(SR * r))
    e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e


def noise(d): return rng.standard_normal(int(SR * d))


def lp(x, cut):  # one-pole low-pass, run twice
    a = np.broadcast_to(np.exp(-2 * np.pi * np.asarray(cut, float) / SR), x.shape)  # cut may change over time
    for _ in range(2):
        y = np.empty_like(x); s = 0.0
        for i, v in enumerate(x): s = (1 - a[i]) * v + a[i] * s; y[i] = s
        x = y
    return x


def place(total, *parts):
    out = np.zeros(int(SR * total))
    for start, x in parts:
        i = int(SR * start); out[i:i + len(x)] += x[: len(out) - i]
    return out


SQUAREISH = (1, 0, .33, 0, .2, 0, .14)
SAW = tuple(1 / k for k in range(1, 12))


def ambulance():  # two-tone "nee-naw"
    parts = []
    for k in range(8):
        f = 960 if k % 2 == 0 else 770
        x = osc(f * (1 + .004 * np.sin(2 * np.pi * 6 * t_(.45))), .45, SQUAREISH) * env(int(SR * .45), .01, .02)
        parts.append((k * .45, x))
    return place(3.6, *parts)


def police():  # rising and falling wail
    d = 3.6; tt = t_(d)
    f = 1000 + 450 * np.sin(2 * np.pi * tt / 1.8 - np.pi / 2)
    return osc(f, d, SQUAREISH) * env(len(tt), .05, .3)


def firetruck():  # two air-horn blasts, then a mechanical siren
    def horn(d): return osc(185, d, SAW) * .6 + osc(233, d, SAW) * .5
    blasts = [(0, horn(.35) * env(int(SR * .35), .02, .05)), (.45, horn(.5) * env(int(SR * .5), .02, .08))]
    d = 2.4; tt = t_(d)
    f = 350 + 750 * (1 - np.exp(-tt / .6)) * np.where(tt < 1.8, 1, np.exp(-(tt - 1.8) / .4))
    wail = osc(f, d, (1, .5, .3, .2)) * env(len(tt), .05, .3) * .9
    return place(3.4, *blasts, (1.0, wail))


def car():  # "beep beep"
    def beep(d): return (osc(405, d, SAW) + osc(510, d, SAW)) * env(int(SR * d), .01, .03)
    return lp(place(1.2, (0, beep(.28)), (.4, beep(.5))), 2500)


def train():  # steam whistle "choo-choo" over a chugging engine
    def toot(d):
        x = sum(osc(f, d, (1, .4, .2)) for f in (440, 554, 659)) + .15 * lp(noise(d), 3000)
        return x * env(int(SR * d), .06, .12)
    chug = np.zeros(int(SR * 3.4))
    for k in range(14):
        b = lp(noise(.14), 900) * np.exp(-np.linspace(0, 6, int(SR * .14)))
        i = int(SR * k * .24); chug[i:i + len(b)] += b * 2.2
    return place(3.4, (0, chug), (.1, toot(.45)), (.75, toot(1.3)))


def ship():  # deep ship horn
    d = 2.6
    x = osc(98, d, (1, .8, .6, .45, .3, .2, .1)) + .5 * osc(146.8, d, (1, .5, .3))
    return lp(x * env(int(SR * d), .25, .5), 1200)


def bicycle():  # "ring ring"
    def ding():
        d = 1.1; tt = t_(d)
        return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * k) for f, a, k in
                   ((2100, 1, 3.5), (2100 * 2.76, .5, 6), (2100 * 5.4, .25, 9), (2108, .6, 3.2)))
    return place(1.6, (0, ding()), (.32, ding()))


def motorbike():  # "vroom"
    d = 2.6; tt = t_(d)
    f = 32 + 85 * np.clip(tt / 1.3, 0, 1) ** 1.5 * np.where(tt < 1.6, 1, np.exp(-(tt - 1.6) / .5))
    ph = np.cumsum(f) / SR
    pulses = np.exp(-((ph % 1) * 12)) - .08
    x = lp(pulses + .25 * noise(d), 1400)
    return x * env(len(tt), .05, .4)


def helicopter():  # rotor "chop chop" and a whining engine
    d = 3; tt = t_(d)
    chop = np.exp(-((tt * 11) % 1) * 9)
    x = lp(noise(d), 700) * (.25 + chop * 1.6) + .05 * osc(880, d, (1, .3))
    return x * env(len(tt), .3, .4)


def munch():  # three crunchy bites
    def bite():
        d = .16; x = noise(d) * (rng.random(int(SR * d)) > .55)
        return lp(x, 3500) * np.exp(-np.linspace(0, 5, int(SR * d)))
    return place(1.0, (0, bite()), (.28, bite()), (.56, bite()))


def bee():  # buzzing that comes and goes
    d = 2.4; tt = t_(d)
    f = 225 + 12 * np.sin(2 * np.pi * 3.1 * tt) + 6 * rng.standard_normal(len(tt)).cumsum() / 900
    x = osc(f, d, SAW) * (.55 + .45 * np.sin(np.pi * tt / d) ** 2)
    return lp(x, 1800) * env(len(tt), .2, .3)


def owl():  # "hoo, hoo-hoo"
    def hoo(d):
        tt = t_(d); f = 390 - 30 * tt / d
        return osc(f, d, (1, .15)) * np.sin(np.pi * tt / d) ** 1.5
    return place(2.0, (0, hoo(.45)), (.75, hoo(.3)), (1.15, hoo(.55)))


def frog():  # "ribbit ribbit"
    def croak(d):
        tt = t_(d); pulses = np.exp(-((tt * 32) % 1) * 7)
        return osc(520 - 120 * tt / d, d, (1, .6, .4)) * pulses * np.sin(np.pi * tt / d)
    return lp(place(1.4, (0, croak(.32)), (.5, croak(.45))), 2400)


def dove():  # soft "coo-OO-oo"
    def coo(d, f0):
        tt = t_(d); f = f0 * (1 + .25 * np.sin(np.pi * tt / d))
        return osc(f, d, (1, .3, .08)) * np.sin(np.pi * tt / d) ** 2
    return place(2.0, (0, coo(.35, 330)), (.45, coo(.8, 360)), (1.35, coo(.4, 320)))


def bus():  # deep double honk
    def honk(d): return (osc(290, d, SAW) + osc(345, d, SAW)) * env(int(SR * d), .02, .05)
    return lp(place(1.3, (0, honk(.32)), (.45, honk(.6))), 1800)


def truck():  # long air horn
    d = 1.6
    return lp((osc(155, d, SAW) + osc(196, d, SAW) * .8 + osc(233, d, SAW) * .6) * env(int(SR * d), .05, .2), 2200)


def tractor():  # slow "putt-putt" engine
    d = 2.6; tt = t_(d)
    pulses = np.exp(-((tt * 9) % 1) * 10)
    return lp(noise(d) * .4 + pulses * osc(70, d, (1, .5, .3)), 900) * env(len(tt), .1, .4)


def plane():  # jet flying past
    d = 3.4; tt = t_(d)
    near = np.exp(-((tt - 1.8) / .8) ** 2)
    x = lp(noise(d), 600 + 2500 * near) * (.15 + near) + .2 * osc(1200 - 300 * np.tanh((tt - 1.8) * 2), d, (1,)) * near
    return x * env(len(tt), .2, .4)


def rocket():  # rumble, then lift-off whoosh
    d = 3.4; tt = t_(d)
    rumble = lp(noise(d), 250) * np.clip(tt / .8, 0, 1)
    whoosh = lp(noise(d), 4000) * np.clip((tt - 1.4) / 1.2, 0, 1) * .6
    return (rumble * 2.2 + whoosh) * env(len(tt), .05, .6)


MAKE = dict(bus=bus, truck=truck, tractor=tractor, plane=plane, rocket=rocket, ambulance=ambulance, police=police, firetruck=firetruck, car=car, train=train, ship=ship, bicycle=bicycle,
            motorbike=motorbike, helicopter=helicopter, munch=munch, bee=bee, owl=owl, frog=frog, dove=dove)
ROOMY = {'ambulance', 'police', 'firetruck', 'train', 'ship', 'bicycle'}  # a little echo, like outdoors

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    tmp = os.path.join(OUT, '_tmp.wav')
    for k, fn in MAKE.items():
        x = fn(); x = x / (np.abs(x).max() or 1) * .9
        with wave.open(tmp, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
        af = ('aecho=0.8:0.5:60|140:0.25|0.15,' if k in ROOMY else '') + 'loudnorm=I=-16:TP=-1.5'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', af, '-ac', '1', '-ar', '44100', '-b:a', '64k',
                        os.path.join(OUT, k + '.mp3')], check=True)
        print('made', k)
    os.remove(tmp)

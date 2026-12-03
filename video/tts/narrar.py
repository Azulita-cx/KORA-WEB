import numpy as np, soundfile as sf
from kokoro import KPipeline
p = KPipeline(lang_code='e')
for i, l in enumerate(open('guion.txt', encoding='utf-8').read().strip().split('\n')):
    a = np.concatenate([x.audio.numpy() for x in p(l, voice='ef_dora', speed=1.05)])
    sf.write(f'public/audio/e{i}.wav', a, 24000)
    print(i, round(len(a)/24000, 2))

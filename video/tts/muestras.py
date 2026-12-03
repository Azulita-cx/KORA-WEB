import torch, soundfile as sf, sys
T = "¿Tu terraza es demasiado calurosa para usarla? En KORA la convertimos en un espacio habitable, con cubiertas térmicas modulares."
from kokoro import KPipeline
p = KPipeline(lang_code='e')
for v in ['ef_dora','em_alex']:
    import numpy as np
    a = np.concatenate([x.audio.numpy() for x in p(T, voice=v, speed=1.05)])
    sf.write(f'kokoro_{v}.wav', a, 24000); print('ok', v)
from qwen_tts import Qwen3TTSModel
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cuda:0", dtype=torch.bfloat16)
ins = "Mujer latinoamericana joven, voz cálida, alegre y cercana, con energía positiva, como una presentadora de un anuncio publicitario, acento neutro peruano."
w, sr = m.generate_voice_design(text=T, language="Spanish", instruct=ins)
sf.write('qwen_diseno.wav', w[0], sr); print('ok qwen')

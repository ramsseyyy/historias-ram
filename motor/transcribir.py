import sherpa_onnx,subprocess,numpy as np,sys
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/voz.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder='m/small-encoder.int8.onnx',decoder='m/small-decoder.int8.onnx',tokens='m/small-tokens.txt',language='es',task='transcribe',num_threads=2)
import re
o=subprocess.run(['ffmpeg','-hide_banner','-i','audio/voz.mp3','-af','silencedetect=n=-33dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
S=[(float(x)+float(y))/2 for x,y in zip(re.findall(r'silence_start: ([\d.]+)',o),re.findall(r'silence_end: ([\d.]+)',o))]
cut=[0]
for s in S:
    if s-cut[-1]>14:cut.append(s)
cut.append(len(a)/16000)
for x,y in zip(cut,cut[1:]):
    s=r.create_stream();s.accept_waveform(16000,a[int(x*16000):int(y*16000)]);r.decode_stream(s);print(f'{x:.1f}-{y:.1f}',s.result.text)

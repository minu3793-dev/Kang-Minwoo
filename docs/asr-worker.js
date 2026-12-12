// 매일 말하기: on-device English speech recognition (Whisper base.en via Transformers.js).
// Tries the GPU (WebGPU, fp16 encoder) first and falls back to the CPU (WebAssembly, 8-bit) if that fails.
import { pipeline, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1";
env.allowLocalModels = false;
try { env.backends.onnx.wasm.numThreads = 1; } catch (e) {}
const MODEL = "onnx-community/whisper-base.en";
let asr = null, loading = null, device = "";
const prog = p => { if (p && p.status === "progress") postMessage({ type: "progress", file: p.file, loaded: p.loaded, total: p.total }); };
async function load(cpu) {
  if (asr) return asr;
  if (!loading) loading = (async () => {
    if (!cpu && self.navigator && navigator.gpu) {
      try {
        const ad = await navigator.gpu.requestAdapter();
        if (ad && ad.features && ad.features.has("shader-f16")) {
          asr = await pipeline("automatic-speech-recognition", MODEL, {
            device: { encoder_model: "webgpu", decoder_model_merged: "wasm" },
            dtype: { encoder_model: "fp16", decoder_model_merged: "q8" },
            progress_callback: prog,
          });
          await asr(new Float32Array(16000));
          device = "webgpu";
          return asr;
        }
      } catch (e) { asr = null; }
    }
    asr = await pipeline("automatic-speech-recognition", MODEL, {
      device: "wasm",
      dtype: { encoder_model: "q8", decoder_model_merged: "q8" },
      progress_callback: prog,
    });
    device = "wasm";
    return asr;
  })().catch(e => { loading = null; throw e; });
  return loading;
}
self.onmessage = async e => {
  const m = e.data;
  if (m.type === "load") {
    try { await load(!!m.cpu); postMessage({ type: "ready", device }); }
    catch (err) { postMessage({ type: "error", message: String((err && err.message) || err) }); }
  } else if (m.type === "run") {
    try { const a = await load(); const out = await a(m.audio); postMessage({ type: "result", id: m.id, text: (out && out.text) || "" }); }
    catch (err) { postMessage({ type: "result", id: m.id, text: "", error: String((err && err.message) || err) }); }
  }
};

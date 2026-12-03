// The interpreter runs in the student's browser, not on a server.
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";
const ready = loadPyodide();
self.onmessage = async ({data}) => {
  let out = "", err = "";
  try {
    const py = await ready;
    self.postMessage({ready:true});
    const add = (old, value) => (old + value + "\n").slice(0, 8000);
    py.setStdout({batched: s => { out = add(out,s); }});
    py.setStderr({batched: s => { err = add(err,s); }});
    const dict = py.globals.get("dict");
    const globals = dict();
    try {
      await py.runPythonAsync(data.code, {globals});
      self.postMessage({out,err});
    } finally { globals.destroy(); dict.destroy(); }
  } catch (e) {
    self.postMessage({error:String(e).slice(0,8000),out,err});
  }
};

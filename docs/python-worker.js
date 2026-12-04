// Execute and grade in the student's browser, not on a server.
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";
const ready = Promise.all([
  loadPyodide(),
  fetch(new URL("./python-grader.py?v=20261204-10", import.meta.url)).then(response => {
    if (!response.ok) throw new Error("Python grader could not be loaded");
    return response.text();
  })
]);
self.onmessage = async ({data}) => {
  try {
    const [py, grader] = await ready;
    self.postMessage({ready:true});
    const dict = py.globals.get("dict");
    const globals = dict();
    try {
      if (!data.spec || !Array.isArray(data.spec.cases) || !data.spec.cases.length) {
        throw new Error("Exercise has no grading specification");
      }
      globals.set("__cfz_code", data.code);
      globals.set("__cfz_spec_json", JSON.stringify(data.spec));
      const result = await py.runPythonAsync(grader + "\ngrade_json(__cfz_code, __cfz_spec_json)", {globals});
      self.postMessage(JSON.parse(result));
    } finally { globals.destroy(); dict.destroy(); }
  } catch (e) {
    self.postMessage({internalError:String(e).slice(0,8000)});
  }
};

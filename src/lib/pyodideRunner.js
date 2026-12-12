/**
 * Loads Pyodide from the jsDelivr CDN and runs Python snippets against a
 * list of canned stdin responses, capturing stdout and any error text.
 *
 * Pyodide is loaded from a CDN rather than bundled, since Vite has no
 * built-in handling for its wasm/data assets and this keeps the frontend a
 * single static build with no extra config.
 */

const PYODIDE_VERSION = '0.26.4';
const PYODIDE_CDN_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

/** @type {Promise<any> | null} */
let pyodideReadyPromise = null;

/**
 * Harness script executed inside Pyodide for every run. It redirects
 * input() to a supplied list of canned responses and stdout to a buffer,
 * so the caller gets back plain text instead of needing a live terminal.
 */
const HARNESS_SOURCE = `
import sys, io, builtins, traceback

def __run_with_inputs__(code, input_lines):
    original_input = builtins.input
    inputs = iter(list(input_lines))

    def fake_input(prompt=""):
        try:
            return next(inputs)
        except StopIteration:
            raise EOFError(
                "This program asked for more input than the test case provided."
            )

    builtins.input = fake_input
    buffer = io.StringIO()
    old_stdout = sys.stdout
    sys.stdout = buffer
    error_text = None
    try:
        exec(code, {"__name__": "__main__", "__builtins__": builtins})
    except Exception:
        error_text = traceback.format_exc()
    finally:
        sys.stdout = old_stdout
        builtins.input = original_input

    return {"stdout": buffer.getvalue(), "error": error_text}
`;

/**
 * Loads (or returns the already-loading) Pyodide runtime.
 * @param {(status: string) => void} [onStatus] called with human-readable progress updates
 * @returns {Promise<any>} the ready Pyodide instance
 */
export function loadPyodideRuntime(onStatus) {
  if (pyodideReadyPromise) {
    return pyodideReadyPromise;
  }

  pyodideReadyPromise = new Promise((resolve, reject) => {
    onStatus?.('Downloading the Python runtime…');
    const script = document.createElement('script');
    script.src = `${PYODIDE_CDN_BASE}pyodide.js`;
    script.onload = async () => {
      try {
        onStatus?.('Starting the Python interpreter…');
        const pyodide = await window.loadPyodide({ indexURL: PYODIDE_CDN_BASE });
        onStatus?.('Preparing the test harness…');
        await pyodide.runPythonAsync(HARNESS_SOURCE);
        onStatus?.('Ready');
        resolve(pyodide);
      } catch (err) {
        reject(err);
      }
    };
    script.onerror = () => {
      reject(new Error('Could not load the Python runtime. Check your internet connection and try again.'));
    };
    document.head.appendChild(script);
  });

  return pyodideReadyPromise;
}

/**
 * Runs a Python snippet with canned input() responses and captures its
 * stdout and any error traceback. Never throws for errors inside the
 * student's Python — those come back as the `error` field.
 *
 * @param {any} pyodide a ready Pyodide instance from loadPyodideRuntime
 * @param {string} code Python source to execute
 * @param {string[]} stdinLines responses returned by successive input() calls
 * @returns {Promise<{ stdout: string, error: string | null }>}
 */
export async function runPython(pyodide, code, stdinLines) {
  const runner = pyodide.globals.get('__run_with_inputs__');
  try {
    const result = runner(code, stdinLines);
    const plain = result.toJs({ dict_converter: Object.fromEntries });
    result.destroy();
    return plain;
  } finally {
    runner.destroy();
  }
}

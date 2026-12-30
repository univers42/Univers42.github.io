// Runs the project's own WebAssembly (pkg/ of Univers42/formula-engine, unchanged) away from the page,
// so that no formula can freeze the page.
import init, { compile, evaluate, validate, free_formula } from './formula_engine.js';
const ready = init({ module_or_path: new URL('./formula_engine_bg.wasm', import.meta.url) });
onmessage = async ({ data: { id, formula, rows } }) => {
  try {
    await ready;
    const check = JSON.parse(validate(formula));
    if (!check.ok) return postMessage({ id, mistake: check.errors[0] });
    const { handle } = JSON.parse(compile(formula)), answers = [], t = performance.now();
    for (const row of rows) { const a = JSON.parse(evaluate(handle, row)); answers.push(a); if (a.error_code === 'budget_exceeded') break; }
    const ms = performance.now() - t; free_formula(handle);
    postMessage({ id, answers, ms, reads: check.dependencies });
  } catch (e) { postMessage({ id, broken: String(e && e.message || e) }); }
};

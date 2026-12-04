"""Local, exercise-specific checks for introductory Python code."""
import ast
import builtins
import contextlib
import copy
import io
import json
import os
import tempfile
from pathlib import Path


class LimitedOutput(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 8000:
            raise ValueError("Output limit exceeded (8000 characters)")
        return super().write(text)


class ReplaceOperands(ast.NodeTransformer):
    def __init__(self, values):
        self.values = values

    def visit_Constant(self, node):
        if type(node.value) is int and node.value in self.values:
            return ast.copy_location(ast.Constant(self.values[node.value]), node)
        return node


def set_initial_price(tree, value):
    # The provided starter may be retained, or price may be used directly.
    if tree.body:
        first = tree.body[0]
        if (isinstance(first, ast.Assign) and len(first.targets) == 1
                and isinstance(first.targets[0], ast.Name)
                and first.targets[0].id == "price"
                and isinstance(first.value, ast.Constant)
                and type(first.value.value) is int and first.value.value == 20):
            first.value = ast.copy_location(ast.Constant(value), first.value)
    return tree


def _execute_case(tree, inputs, case):
    out, err = LimitedOutput(), LimitedOutput()
    printed = False

    def observed_print(*args, **kwargs):
        nonlocal printed
        printed = True
        return builtins.print(*args, **kwargs)

    lines = iter(case.get("stdin", []))

    def observed_input(prompt=""):
        if prompt:
            builtins.print(prompt, end="")
        try:
            return next(lines)
        except StopIteration:
            raise EOFError("No more test input") from None

    scope = {"__name__": "__main__", "print": observed_print, "input": observed_input, **inputs}
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            exec(compile(ast.fix_missing_locations(tree), "<student>", "exec"), scope)
    except (Exception, SystemExit) as exc:
        return {"out": out.getvalue(), "err": err.getvalue(),
                "error": f"{type(exc).__name__}: {exc}"[:8000], "printed": printed}
    result = {"out": out.getvalue(), "err": err.getvalue(), "printed": printed}
    # Check the final values requested by the exercise, not just stdout.
    for name, expected in case.get("state", {}).items():
        value = scope.get(name)
        if type(value) is not type(expected) or value != expected:
            return {**result, "stateMismatch": name, "stateExpected": expected}
    # Call the named function with independent arguments: a correct printed
    # value alone does not demonstrate that the function returns it.
    check = case.get("functionCheck")
    if check:
        try:
            with contextlib.redirect_stdout(LimitedOutput()), contextlib.redirect_stderr(LimitedOutput()):
                value = scope[check["name"]](*copy.deepcopy(check["args"]))
        except (Exception, SystemExit) as exc:
            return {**result, "functionMismatch": check["name"],
                    "functionError": f"{type(exc).__name__}: {exc}"[:8000]}
        expected = check["expected"]
        if type(value) is not type(expected) or value != expected:
            return {**result, "functionMismatch": check["name"]}
    return result


def run_case(tree, inputs, case):
    # Test files are recreated for every case; never reuse a previous result.
    if "files" not in case and "fileCheck" not in case:
        return _execute_case(tree, inputs, case)
    with tempfile.TemporaryDirectory(prefix="cfz-") as directory:
        previous = os.getcwd()
        try:
            os.chdir(directory)
            for name, content in case.get("files", {}).items():
                Path(name).write_text(content, encoding="utf-8")
            result = _execute_case(tree, inputs, case)
            if "error" in result:
                return result
            for name, expected in case.get("fileCheck", {}).items():
                try:
                    actual = Path(directory, name).read_text(encoding="utf-8")
                except (OSError, UnicodeError):
                    actual = None
                if actual != expected:
                    return {**result, "fileMismatch": name, "fileExpected": expected}
            return result
        finally:
            os.chdir(previous)


def missing_requirement(nodes, req):
    if "node" in req:
        return not any(type(n).__name__ == req["node"] for n in nodes)
    if "load" in req:
        return not any(
            (isinstance(n, ast.Name) and n.id == req["load"] and isinstance(n.ctx, ast.Load))
            or (isinstance(n, ast.AugAssign) and isinstance(n.target, ast.Name)
                and n.target.id == req["load"]) for n in nodes)
    if "store" in req:
        return not any(isinstance(n, ast.Name) and n.id == req["store"]
                       and isinstance(n.ctx, ast.Store) for n in nodes)
    if "call" in req:
        return not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name)
                       and n.func.id == req["call"] for n in nodes)
    if "method" in req:
        return not any(isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)
                       and n.func.attr == req["method"] for n in nodes)
    if "function" in req:
        return not any(isinstance(n, ast.FunctionDef) and n.name == req["function"] for n in nodes)
    if "elif" in req:
        return not any(isinstance(n, ast.If) and len(n.orelse) == 1
                       and isinstance(n.orelse[0], ast.If) for n in nodes)
    if "else" in req:
        return not any(isinstance(n, ast.If) and n.orelse
                       and not (len(n.orelse) == 1 and isinstance(n.orelse[0], ast.If))
                       for n in nodes)
    return True


def grade(code, spec):
    kind = spec["kind"]
    cases = spec["cases"]
    total = len(cases)
    result = {"ok": False, "passed": 0, "total": total, "out": "", "err": ""}
    try:
        tree = ast.parse(code, filename="<student>")
    except SyntaxError as exc:
        return {**result, "reason": "python_error", "error": f"SyntaxError: {exc.msg} (line {exc.lineno})"}
    nodes = list(ast.walk(tree))
    if kind in ("multiply", "price") and not any(isinstance(n, ast.Mult) for n in nodes):
        return {**result, "reason": "need_multiplication"}
    if kind == "price" and not any(
            (isinstance(n, ast.Name) and n.id == "price" and isinstance(n.ctx, ast.Load))
            or (isinstance(n, ast.AugAssign) and isinstance(n.target, ast.Name) and n.target.id == "price")
            for n in nodes):
        return {**result, "reason": "need_price"}
    for req in spec.get("requirements", []):
        if missing_requirement(nodes, req):
            return {**result, "reason": "need_concept", "missing": req.get("label", "required construct")}
    for i, case in enumerate(cases):
        variant = copy.deepcopy(tree)
        inputs = copy.deepcopy(case.get("inputs", {}))
        if kind == "multiply":
            variant = ReplaceOperands({6: case["a"], 7: case["b"]}).visit(variant)
        elif kind == "price":
            inputs["price"] = case["price"]
            variant = set_initial_price(variant, case["price"])
        actual = run_case(variant, inputs, case)
        if i == 0:
            result.update(out=actual["out"], err=actual["err"])
        if "error" in actual:
            return {**result, "reason": "python_error", "error": actual["error"], "failedCase": case}
        if not actual["printed"]:
            return {**result, "reason": "need_print", "failedCase": case}
        if actual["out"].removesuffix("\n") != case["expected"]:
            return {**result, "reason": "incorrect_output" if i == 0 else "not_general",
                    "failedCase": case, "actual": actual["out"]}
        if "fileMismatch" in actual:
            return {**result, "reason": "wrong_file", "name": actual["fileMismatch"],
                    "expectedValue": actual["fileExpected"], "failedCase": case}
        if "stateMismatch" in actual:
            return {**result, "reason": "wrong_state", "name": actual["stateMismatch"],
                    "expectedValue": actual["stateExpected"], "failedCase": case}
        if "functionMismatch" in actual:
            return {**result, "reason": "wrong_return", "name": actual["functionMismatch"],
                    "functionError": actual.get("functionError"), "failedCase": case}
        result["passed"] += 1
    return {**result, "ok": True}


def grade_json(code, spec_json):
    return json.dumps(grade(code, json.loads(spec_json)), ensure_ascii=False)

"""Local, exercise-specific checks for introductory Python code."""
import ast
import builtins
import contextlib
import copy
import io
import json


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


def run_case(tree, inputs):
    out, err = LimitedOutput(), LimitedOutput()
    printed = False

    def observed_print(*args, **kwargs):
        nonlocal printed
        printed = True
        return builtins.print(*args, **kwargs)

    scope = {"__name__": "__main__", "print": observed_print, **inputs}
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            exec(compile(ast.fix_missing_locations(tree), "<student>", "exec"), scope)
    except (Exception, SystemExit) as exc:
        return {"out": out.getvalue(), "err": err.getvalue(),
                "error": f"{type(exc).__name__}: {exc}"[:8000], "printed": printed}
    return {"out": out.getvalue(), "err": err.getvalue(), "printed": printed}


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
    for i, case in enumerate(cases):
        variant = copy.deepcopy(tree)
        inputs = {}
        if kind == "multiply":
            variant = ReplaceOperands({6: case["a"], 7: case["b"]}).visit(variant)
        elif kind == "price":
            inputs["price"] = case["price"]
            variant = set_initial_price(variant, case["price"])
        actual = run_case(variant, inputs)
        if i == 0:
            result.update(out=actual["out"], err=actual["err"])
        if "error" in actual:
            return {**result, "reason": "python_error", "error": actual["error"], "failedCase": case}
        if not actual["printed"]:
            return {**result, "reason": "need_print", "failedCase": case}
        if actual["out"].removesuffix("\n") != case["expected"]:
            return {**result, "reason": "incorrect_output" if i == 0 else "not_general",
                    "failedCase": case, "actual": actual["out"]}
        result["passed"] += 1
    return {**result, "ok": True}


def grade_json(code, spec_json):
    return json.dumps(grade(code, json.loads(spec_json)), ensure_ascii=False)

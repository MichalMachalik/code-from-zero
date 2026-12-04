"""Validate all course metadata and executable reference solutions."""
import importlib.util
import contextlib
import io
import re
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("course_grader", ROOT / "docs/python-grader.py")
grader = importlib.util.module_from_spec(spec)
spec.loader.exec_module(grader)
lessons = json.loads((ROOT / "docs/course.js").read_text(encoding="utf-8").split("export const lessons = ", 1)[1].split(";\nexport const roadmap = ", 1)[0])
solutions = json.loads((ROOT / "tests/course_solutions.json").read_text(encoding="utf-8"))
solutions.update({"01-01-e": 'print("Python")', "01-01-f": "print(6 * 7)", "01-02-e": "price = 20\nprint(price * 3)"})


class CourseTests(unittest.TestCase):
    def test_metadata(self):
        ids = set()
        for lesson in lessons:
            self.assertTrue(lesson["notes"]["cs"])
            self.assertTrue(lesson["notes"]["en"])
            for q in lesson["questions"]:
                self.assertNotIn(q["id"], ids)
                ids.add(q["id"])
                for key in ("prompt", "hint", "why"):
                    self.assertTrue(q[key]["cs"])
                    self.assertTrue(q[key]["en"])
                if q["type"] == "choice":
                    self.assertIn(q["answer"], range(len(q["options"])))
        self.assertEqual(len(ids), 250)
        self.assertEqual(len(lessons), 27)

    def test_prediction_answers(self):
        for lesson in lessons:
            for q in lesson["questions"]:
                if q["type"] != "predict":
                    continue
                with self.subTest(qid=q["id"]):
                    code = re.sub(r"^OUTPUT (.*)$", r"print(\1)", q["code"], flags=re.M)
                    if q["id"] == "01-09-b":
                        code = code.replace("n = 3", "n = 3\ncount = 0").replace(
                            "    n = n - 1", "    n = n - 1\n    count += 1"
                        ) + "\nprint(count)"
                    out = io.StringIO()
                    with contextlib.redirect_stdout(out):
                        exec(compile(code, q["id"], "exec"), {})
                    actual = out.getvalue().removesuffix("\n")
                    if q["id"] == "01-01-g":
                        actual = actual.splitlines()[1]
                    elif q["id"] == "01-08-a":
                        actual = actual.splitlines()[-1]
                    elif q["id"] == "01-08-b":
                        actual = str(len(actual.splitlines()))
                    self.assertEqual(actual, q["answer"])

    def test_fill_syntax(self):
        for lesson in lessons:
            for q in lesson["questions"]:
                if q["type"] == "fill":
                    with self.subTest(qid=q["id"]):
                        self.assertEqual(q["code"].count("____"), 1)
                        compile(q["code"].replace("____", q["answer"]), q["id"], "exec")

    def test_reference_solutions(self):
        questions = {q["id"]: q for l in lessons for q in l["questions"] if q["type"] == "code"}
        self.assertEqual(set(questions), set(solutions))
        for qid, code in solutions.items():
            with self.subTest(qid=qid):
                result = grader.grade(code, questions[qid]["grade"])
                self.assertTrue(result["ok"], result)
                self.assertEqual(result["passed"], result["total"])

    def test_real_state_and_return(self):
        questions = {q["id"]: q for l in lessons for q in l["questions"]}
        bad = {
            "01-02-k": 'if False:\n    score = score + 5\nprint(score + 5)',
            "01-02-l": 'total = 0\nprint(price * quantity + total)',
            "01-10-g": 'if False:\n    items.append(value)\nprint([value][-1])',
            "01-11-f": 'def double(x):\n    return n * 2\nprint(double(n))',
            "01-11-g": 'def add(a, b):\n    return x + y\nprint(add(x, y))',
            "01-11-h": 'def is_even(x):\n    return n % 2 == 0\nprint(is_even(n))',
            "01-12-h": 'def positive_sum(items):\n    total = 0\n    for item in values:\n        if item > 0:\n            total += item\n    return total\nprint(positive_sum(values))',
            "01-09-h": 'while False:\n    print(limit)\nprint("1\\n2\\n3")',
        }
        for qid, code in bad.items():
            with self.subTest(qid=qid):
                result = grader.grade(code, questions[qid]["grade"])
                self.assertFalse(result["ok"], result)

    def test_all_code_rejects_bad_syntax_and_wrong_output(self):
        for lesson in lessons:
            for q in lesson["questions"]:
                if q["type"] == "code":
                    with self.subTest(qid=q["id"]):
                        self.assertFalse(grader.grade("print(", q["grade"])["ok"])
                        self.assertFalse(grader.grade("print('WRONG')", q["grade"])["ok"])

    def test_input_and_file_contracts(self):
        questions = {q["id"]: q for l in lessons for q in l["questions"]}
        q = questions["01-13-f"]
        self.assertTrue(grader.grade(q["solution"], q["grade"])["ok"])
        self.assertFalse(grader.grade('print("Ada")', q["grade"])["ok"])
        q = questions["01-20-g"]
        self.assertTrue(grader.grade(q["solution"], q["grade"])["ok"])
        bad = 'if False:\n    with open("result.txt", "w") as f:\n        f.write(text)\nprint("Done")'
        result = grader.grade(bad, q["grade"])
        self.assertFalse(result["ok"], result)
        self.assertEqual(result["reason"], "wrong_file")

    def test_fixed_answers_rejected(self):
        for lesson in lessons:
            for q in lesson["questions"]:
                if q["type"] != "code" or len(q["grade"]["cases"]) < 2:
                    continue
                with self.subTest(qid=q["id"]):
                    result = grader.grade("print(" + repr(q["answer"]) + ")", q["grade"])
                    self.assertFalse(result["ok"], result)


if __name__ == "__main__":
    unittest.main()

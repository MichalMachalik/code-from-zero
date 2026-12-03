import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("grader", Path(__file__).resolve().parents[1] / "docs/python-grader.py")
grader = importlib.util.module_from_spec(spec)
spec.loader.exec_module(grader)

TEXT = {"kind": "text", "cases": [{"expected": "Python"}]}
MULT = {"kind": "multiply", "cases": [{"a": 6, "b": 7, "expected": "42"}, {"a": 8, "b": 9, "expected": "72"}, {"a": 4, "b": 11, "expected": "44"}]}
PRICE = {"kind": "price", "cases": [{"price": 20, "expected": "60"}, {"price": 7, "expected": "21"}, {"price": 125, "expected": "375"}, {"price": 0, "expected": "0"}]}


class GradingTests(unittest.TestCase):
    def test_text(self):
        for code in ['print("Python")', "print('Py' + 'thon')", "print('Python', end='')"]:
            with self.subTest(code=code):
                self.assertTrue(grader.grade(code, TEXT)["ok"])
        for code in ['print("Python ")', 'print("Python\\n")', 'import sys; sys.stdout.write("Python")']:
            with self.subTest(code=code):
                self.assertFalse(grader.grade(code, TEXT)["ok"])

    def test_multiplication(self):
        for code in ['print(6*7)', 'print(7 * 6)', 'a=6\nb=7\nprint(a*b)', 'a=6\na*=7\nprint(a)', 'print(str(6*7))']:
            with self.subTest(code=code):
                self.assertEqual(grader.grade(code, MULT)["passed"], 3)
        for code in ['print(42)', 'print("42")', 'print(6+36)', '6*7\nprint(42)', '# 6*7\nprint(42)']:
            with self.subTest(code=code):
                self.assertFalse(grader.grade(code, MULT)["ok"])

    def test_price(self):
        for code in ['price=20\nprint(price*3)', 'print(3*price)', '# a comment\nprice = 20\ntotal = price * 3\nprint(total)', 'price *= 3\nprint(price)']:
            with self.subTest(code=code):
                self.assertEqual(grader.grade(code, PRICE)["passed"], 4)
        for code in ['print(60)', 'price=20\nprint(20*3)', 'price=20\nprice*3\nprint(60)', 'print(price*0+60)', 'price=20\nprint(price+price+price)', 'price=20\nprice=20\nprint(price*3)']:
            with self.subTest(code=code):
                self.assertFalse(grader.grade(code, PRICE)["ok"])

    def test_general_exercises(self):
        spec = {"kind": "exercise", "requirements": [
            {"node": "Add", "label": "+"}, {"load": "a", "label": "a"},
            {"load": "b", "label": "b"}, {"call": "print", "label": "print()"}],
            "cases": [{"inputs": {"a": 4, "b": 9}, "expected": "13"},
                      {"inputs": {"a": -3, "b": 5}, "expected": "2"}]}
        self.assertTrue(grader.grade("print(a+b)", spec)["ok"])
        self.assertFalse(grader.grade("print(13)", spec)["ok"])
        self.assertEqual(grader.grade("print(a+9)", spec)["reason"], "need_concept")
        self.assertEqual(grader.grade("a+b\nprint(13)", spec)["reason"], "not_general")

    def test_error_and_limits(self):
        self.assertEqual(grader.grade('print(', MULT)["reason"], "python_error")
        self.assertEqual(grader.grade('print(6*7/0)', MULT)["reason"], "python_error")
        self.assertEqual(grader.grade('print("x" * 9000)', TEXT)["reason"], "python_error")
        self.assertEqual(grader.grade('raise SystemExit(0)', TEXT)["reason"], "python_error")

    def test_feedback_and_retry(self):
        bad = grader.grade('price=20\nprice*3\nprint(60)', PRICE)
        self.assertEqual(bad["reason"], "not_general")
        self.assertEqual(bad["passed"], 1)
        self.assertEqual(bad["failedCase"]["price"], 7)
        self.assertEqual(bad["actual"], "60\n")
        self.assertTrue(grader.grade('print(price*3)', PRICE)["ok"])


if __name__ == "__main__":
    unittest.main()

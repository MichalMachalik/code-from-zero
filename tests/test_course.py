"""Validate all course metadata and executable reference solutions."""
import importlib.util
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
        self.assertEqual(len(ids), 116)

    def test_reference_solutions(self):
        questions = {q["id"]: q for l in lessons for q in l["questions"] if q["type"] == "code"}
        self.assertEqual(set(questions), set(solutions))
        for qid, code in solutions.items():
            with self.subTest(qid=qid):
                result = grader.grade(code, questions[qid]["grade"])
                self.assertTrue(result["ok"], result)
                self.assertEqual(result["passed"], result["total"])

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

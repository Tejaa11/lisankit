import contextlib
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from lisankit.cli import main

class CLITests(unittest.TestCase):
    def run_cli(self, args, stdin=""):
        out = io.StringIO()
        with patch("sys.stdin", io.StringIO(stdin)), contextlib.redirect_stdout(out):
            self.assertEqual(main(args), 0)
        return out.getvalue().strip()

    def test_strip(self):
        self.assertEqual(self.run_cli(["strip", "--text", "كِتَابٌ"]), "كتاب")
    def test_stdin(self):
        self.assertEqual(self.run_cli(["normalize"], "إِنْسَان"), "انسان")
    def test_preserve(self):
        self.assertEqual(self.run_cli(["normalize", "--preserve-alef", "--text", "أَحْمَد"]), "أحمد")
    def test_tokens(self):
        self.assertEqual(json.loads(self.run_cli(["tokens", "--text", "كتاب قلم"])), ["كتاب", "قلم"])
    def test_file(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "sample.txt"
            path.write_text("كتاب كتاب", encoding="utf-8")
            self.assertEqual(json.loads(self.run_cli(["frequency", "--file", str(path)])), {"كتاب": 2})
    def test_conflicting_sources(self):
        with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit) as exc:
            main(["strip", "--text", "كتاب", "--file", "x"])
        self.assertEqual(exc.exception.code, 2)

"""Command-line interface for LisanKit."""
import argparse
import json
import sys
from pathlib import Path
from . import strip_diacritics, normalize, tokenize, vocabulary

def main(argv=None):
    parser = argparse.ArgumentParser(description="Arabic text preprocessing")
    parser.add_argument("operation", choices=["strip", "normalize", "tokens", "frequency"])
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--text")
    source.add_argument("--file", type=Path)
    parser.add_argument("--preserve-alef", action="store_true")
    args = parser.parse_args(argv)
    if args.preserve_alef and args.operation != "normalize":
        parser.error("--preserve-alef requires normalize")
    try:
        text = args.text if args.text is not None else args.file.read_text(encoding="utf-8") if args.file else sys.stdin.read()
        if args.operation == "strip":
            result = strip_diacritics(text)
        elif args.operation == "normalize":
            result = normalize(text, fold_alef=not args.preserve_alef)
        else:
            result = json.dumps(tokenize(text) if args.operation == "tokens" else vocabulary(text), ensure_ascii=False)
        print(result)
    except (OSError, UnicodeError) as exc:
        parser.exit(1, f"lisankit: {exc}\n")
    return 0

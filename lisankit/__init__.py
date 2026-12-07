"""Small, dependency-free Arabic text processing utilities."""
import re
from collections import Counter

_MARKS = re.compile(r'[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7-\u06e8\u06ea-\u06ed]')
_WORD = re.compile(r'[\u0621-\u063a\u0641-\u064a\u0671-\u06d3]+')

def strip_diacritics(text: str) -> str:
    return _MARKS.sub('', text)

def normalize(text: str) -> str:
    """Lossy search normalization; not suitable for preserving original spelling."""
    return strip_diacritics(text).replace('ـ', '').translate(str.maketrans('أإآٱ','اااا'))

def tokenize(text: str) -> list[str]:
    return _WORD.findall(strip_diacritics(text).replace('ـ', ''))

def vocabulary(text: str) -> dict[str, int]:
    return dict(Counter(tokenize(text)))

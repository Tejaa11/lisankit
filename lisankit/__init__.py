"""Dependency-free Arabic text utilities for modern Arabic."""
import re
import unicodedata
from collections import Counter

__all__ = ["strip_diacritics", "normalize", "tokenize", "vocabulary"]
_MARKS = re.compile(r'[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7-\u06e8\u06ea-\u06ed]')
_ALEF = str.maketrans('أإآٱ', 'اااا')

def strip_diacritics(text: str) -> str:
    """Remove selected Arabic combining marks after canonical composition."""
    return _MARKS.sub('', unicodedata.normalize('NFC', text))

def normalize(text: str, *, fold_alef: bool = True) -> str:
    """Normalize for search; this is a lossy operation."""
    result = strip_diacritics(text).replace('ـ', '')
    return result.translate(_ALEF) if fold_alef else result

def _is_arabic_letter(char: str) -> bool:
    return unicodedata.category(char).startswith('L') and unicodedata.name(char, '').startswith('ARABIC LETTER ')

def tokenize(text: str) -> list[str]:
    """Return contiguous Arabic letters; numbers and punctuation delimit words."""
    tokens = []
    current = []
    for char in strip_diacritics(text).replace('ـ', ''):
        if _is_arabic_letter(char):
            current.append(char)
        elif current:
            tokens.append(''.join(current))
            current = []
    if current:
        tokens.append(''.join(current))
    return tokens

def vocabulary(text: str) -> dict[str, int]:
    """Count tokens, preserving their first-seen order."""
    return dict(Counter(tokenize(text)))

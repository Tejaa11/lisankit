# LisanKit

Open-source Arabic text processing toolkit for educators, researchers and AI developers. Experimental Python prototype (v0.1.0), with no runtime dependencies.

## Quick start

Requires Python 3.10+. Clone this repository and run from its root.

```python
from lisankit import strip_diacritics, normalize, tokenize, vocabulary
print(strip_diacritics('كِتَابٌ'))  # كتاب
print(vocabulary('كتاب كتاب قلم'))  # {'كتاب': 2, 'قلم': 1}
```

Run tests: `python -m unittest discover -s tests -v`.

## Limitations

Normalization is lossy; retain source text, especially religious and scholarly texts. Tokenization is basic, not morphological segmentation. Persian and Urdu support is not validated.

## Contributing

Open an issue with a real use case or reproducible bug before substantial changes. Include tests and explain linguistic assumptions. Review changes for correctness.

## Roadmap

- Validate Unicode coverage with Arabic speakers.
- Add optional normalization policies and a command-line interface.
- Build an educational corpus from appropriately licensed text.
- Document real-world integrations and limitations.

Early prototype; no adoption or external contributors claimed.

See LICENSE for licensing terms.

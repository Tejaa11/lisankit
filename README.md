# LisanKit | لسان كِت

[العربية](README.ar.md) · [Contributing](CONTRIBUTING.md) · [MIT License](LICENSE)

A small, dependency-free Python toolkit for modern Arabic text preprocessing, designed for educators, researchers and developers. **Experimental prototype**, not a morphological analyzer or a validated Quranic text processor.

## Quick start

Requires Python 3.10+. From a terminal:

```sh
git clone https://github.com/rayyanhafiz/lisankit.git
cd lisankit
python -m pip install .
```

```python
from lisankit import strip_diacritics, normalize, tokenize, vocabulary

strip_diacritics("كِتَابٌ")  # كتاب
normalize("إِنْسَان")  # انسان
normalize("أَحْمَد", fold_alef=False)  # أحمد
tokenize("كتاب١٢قلم")  # ['كتاب', 'قلم']
vocabulary("كتاب كتاب قلم")  # {'كتاب': 2, 'قلم': 1}
```

## API and limitations

| Function | Behavior |
|---|---|
| strip_diacritics(text) | NFC composition and removal of selected Arabic combining marks |
| normalize(text, *, fold_alef=True) | Remove marks and tatweel; optionally fold alef variants |
| tokenize(text) | Contiguous Arabic letters; punctuation and numbers separate words |
| vocabulary(text) | Token counts in first-seen order |

Normalization is lossy. Preserve original texts, especially religious and scholarly sources. Arabic-script languages other than Arabic and presentation-form glyphs are not comprehensively validated. Tokenization does not segment clitics.

## Development

Run `python -m unittest discover -s tests -v` from the project root. See the contribution guide for review requirements.

## Roadmap

- Validate Unicode edge cases with Arabic speakers.
- Add a CLI and a browser playground.
- Develop examples using appropriately licensed educational texts.

No external adoption or contribution metrics are claimed. MIT licensed.

## Browser playground

The static website lives in `docs/`. Preview locally using `python -m http.server 8000 --directory docs`, then visit `http://localhost:8000`. Run browser-core tests using `node --test tests/web.test.mjs`. For GitHub Pages, select Settings → Pages → Deploy from a branch → main → /docs. The expected public address is https://rayyanhafiz.github.io/lisankit/ once Pages is enabled. Text is processed locally in the browser; the web implementation is experimental and may differ from Python on uncommon Unicode characters.

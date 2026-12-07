import unittest
from lisankit import normalize, strip_diacritics, tokenize, vocabulary

class CoreTests(unittest.TestCase):
    def test_diacritics(self):
        self.assertEqual(strip_diacritics('كِتَابٌ'), 'كتاب')
    def test_normalize(self):
        self.assertEqual(normalize('إِنْسَان'), 'انسان')
    def test_tokens(self):
        self.assertEqual(tokenize('مرحبا، عالم! 123'), ['مرحبا', 'عالم'])
    def test_vocabulary(self):
        self.assertEqual(vocabulary('كتاب كتاب قلم'), {'كتاب': 2, 'قلم': 1})
    def test_empty(self):
        self.assertEqual(tokenize(''), [])

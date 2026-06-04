from id_calc import sum_of_odds_from_id


def test_valid_id_sequence():
    # 12345 -> digit sum = 15
    # odd numbers: 1+3+5+7+9+11+13+15 = 64
    assert sum_of_odds_from_id("12345") == 64


def test_empty_or_spaced_input():
    assert sum_of_odds_from_id("") == 0
    assert sum_of_odds_from_id("      ") == 0


def test_invalid_characters():
    assert sum_of_odds_from_id("12A34") == 0
    assert sum_of_odds_from_id("99#11") == 0
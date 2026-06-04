def sum_of_odds_from_id(student_id):
    if student_id is None:
        return 0

    cleaned = "".join(student_id.split())

    if cleaned == "":
        return 0

    if not cleaned.isdigit():
        return 0

    digit_sum = sum(int(digit) for digit in cleaned)

    odd_sum = sum(i for i in range(1, digit_sum + 1) if i % 2 == 1)

    return odd_sum
def sum_of_evens_from_name(full_name):

    cleaned = full_name.replace(" ", "")

    if cleaned == "":
        return 0

    ascii_sum = sum(ord(ch) for ch in cleaned)

    even_sum = sum(
        num
        for num in range(2, ascii_sum + 1, 2)
    )

    return even_sum
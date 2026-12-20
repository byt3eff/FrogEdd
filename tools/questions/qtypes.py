"""Kavram sorusu yapıcıları. Kod içeren sorularda doğru cevap derleme sırasında kod çalıştırılarak bulunur."""

def TF(d, prompt, answer, explanation="", code=""):
    """Doğru/Yanlış: answer elle verilir."""
    return {"type": "tf", "difficulty": d, "prompt": prompt, "answer": answer, "explanation": explanation, "code": code}

def TFO(d, prompt, code, claimed, explanation=""):
    """Doğru/Yanlış: 'Bu kodun çıktısı <claimed>' iddiası; cevap kod çalıştırılarak hesaplanır."""
    return {"type": "tf", "difficulty": d, "prompt": prompt, "code": code, "claimed": claimed, "explanation": explanation}

def MC(d, prompt, choices, answer, explanation="", code=""):
    """5 şıklı: answer doğru şıkkın indeksi (0–4)."""
    assert len(choices) == 5, prompt
    return {"type": "mc", "difficulty": d, "prompt": prompt, "choices": choices, "answer": answer, "explanation": explanation, "code": code}

def MCO(d, prompt, code, choices, explanation=""):
    """5 şıklı çıktı sorusu: doğru şık, kodun çıktısına eşit olan şıktır (tam olarak bir tane olmalı)."""
    assert len(choices) == 5, prompt
    return {"type": "mc", "difficulty": d, "prompt": prompt, "code": code, "choices": choices, "answer": None, "explanation": explanation, "verify": True}

def OUT(d, code):
    """Kod çıktısı sorusu (beklenen çıktı çalıştırılarak bulunur)."""
    return {"type": "output", "difficulty": d, "code": code}

def MCE(d, prompt, code, choices, explanation=""):
    """5 şıklı 'çıktı + hata' sorusu: kod çalıştırılır; hata olursa çıktıya 'HataTipi: mesaj' satırı eklenir
    ve doğru şık bu metne eşit olan şıktır."""
    assert len(choices) == 5, prompt
    return {"type": "mc", "difficulty": d, "prompt": prompt, "code": code, "choices": choices, "answer": None,
            "explanation": explanation, "verify": True, "errors": True}

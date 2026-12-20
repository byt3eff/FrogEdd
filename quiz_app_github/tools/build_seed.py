"""Ders quizlerini (tools/questions/*.py) çalıştırıp beklenen çıktıları hesaplar ve js/seed.js üretir.
Kullanım: python3 tools/build_seed.py
Her soru ayrı, boş bir geçici klasörde çalıştırılır (dosya işlemleri soruları için)."""
import contextlib, io, json, os, pathlib, random, sys, tempfile, textwrap

ROOT = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "questions"))
import selim, lab, selim_concepts, practice, tekrar  # noqa: E402

SEED_VERSION = 8
COURSES = [("selim", "Selim Lectures", selim.QUIZZES), ("lab", "Lab Sessions", lab.QUIZZES),
           ("pratik", "Practice Quizzes", practice.QUIZZES + tekrar.QUIZZES)]


def run(code, errors=False):
    """Kodu çalıştırıp çıktısını döndürür. errors=True ise hata çıktının sonuna 'Tip: mesaj' olarak eklenir."""
    buf = io.StringIO()
    old = os.getcwd()
    with tempfile.TemporaryDirectory() as tmp:
        os.chdir(tmp)
        try:
            with contextlib.redirect_stdout(buf):
                try:
                    exec(compile(code, "<quiz>", "exec"), {"__name__": "__main__"})
                except Exception as e:  # noqa: BLE001
                    if not errors:
                        raise
                    print(f"{type(e).__name__}: {e}")
        finally:
            os.chdir(old)
    return buf.getvalue().rstrip("\n")


courses, groups, questions, errors = [], [], [], []


def add_output(qid, quiz_id, difficulty, code):
    code = textwrap.dedent(code).strip("\n")
    if "input(" in code:
        errors.append(f"{qid}: input() kullanıyor")
    try:
        expected = run(code)
    except Exception as e:  # noqa: BLE001
        errors.append(f"{qid}: {type(e).__name__}: {e}"); return
    if not expected.strip():
        errors.append(f"{qid}: çıktı boş")
    questions.append({"id": qid, "groupId": quiz_id, "type": "output", "difficulty": difficulty, "code": code, "expected": expected})


def add_mixed_quiz(quiz_id, items):
    """Karışık quiz: (zorluk, kod) demetleri ve OUT() kod çıktısı; TF/MC sözlükleri kavram sorusu."""
    for n, item in enumerate(items, 1):
        qid = f"{quiz_id}-q{n}"
        if isinstance(item, tuple):
            add_output(qid, quiz_id, *item)
        elif item["type"] == "output":
            add_output(qid, quiz_id, item["difficulty"], item["code"])
        else:
            add_concept_quiz(quiz_id, [item], start=n)


def add_output_quiz(quiz_id, items):
    for n, (difficulty, code) in enumerate(items, 1):
        code = textwrap.dedent(code).strip("\n")
        qid = f"{quiz_id}-q{n}"
        if "input(" in code:
            errors.append(f"{qid}: input() kullanıyor")
        try:
            expected = run(code)
        except Exception as e:  # noqa: BLE001
            errors.append(f"{qid}: {type(e).__name__}: {e}"); continue
        if not expected.strip():
            errors.append(f"{qid}: çıktı boş")
        questions.append({"id": qid, "groupId": quiz_id, "type": "output", "difficulty": difficulty, "code": code, "expected": expected})


def add_concept_quiz(quiz_id, items, start=1):
    for n, item in enumerate(items, start):
        qid = f"{quiz_id}-q{n}"
        q = {"id": qid, "groupId": quiz_id, "type": item["type"], "difficulty": item["difficulty"],
             "prompt": item["prompt"].strip(), "code": textwrap.dedent(item.get("code", "")).strip("\n"),
             "explanation": item.get("explanation", "").strip()}
        try:
            if item["type"] == "tf":
                if "claimed" in item:  # cevap kod çalıştırılarak bulunur
                    q["answer"] = run(q["code"]) == item["claimed"]
                else:
                    q["answer"] = item["answer"]
                if not isinstance(q["answer"], bool):
                    errors.append(f"{qid}: D/Y cevabı bool değil")
            else:
                q["choices"] = list(item["choices"])  # çıktı doğrulaması için önce orijinal; aşağıda çevrilir
                if len(set(q["choices"])) != 5:
                    errors.append(f"{qid}: şıklar tekrar ediyor")
                if item.get("verify"):
                    out = run(q["code"], errors=item.get("errors", False))
                    hits = [i for i, c in enumerate(q["choices"]) if c == out]
                    if len(hits) != 1:
                        errors.append(f"{qid}: çıktı {out!r} şıklarda {len(hits)} kez var")
                        continue
                    q["answer"] = hits[0]
                else:
                    q["answer"] = item["answer"]
                if not (isinstance(q["answer"], int) and 0 <= q["answer"] < 5):
                    errors.append(f"{qid}: geçersiz cevap indeksi")
                    continue
                # Doğru şık hep aynı harfte olmasın: soru id'sine göre sabit karıştır
                order = list(range(5))
                random.Random(qid).shuffle(order)
                q["choices"] = [q["choices"][i] for i in order]
                q["answer"] = order.index(q["answer"])
        except Exception as e:  # noqa: BLE001
            errors.append(f"{qid}: {type(e).__name__}: {e}"); continue
        questions.append(q)


for course_id, course_title, quizzes in COURSES:
    courses.append({"id": course_id, "title": course_title})
    for quiz_id, quiz_title, items in quizzes:
        groups.append({"id": quiz_id, "title": quiz_title, "courseId": course_id})
        if course_id == "pratik":
            add_mixed_quiz(quiz_id, items)
        else:
            add_output_quiz(quiz_id, items)
        concept = getattr(selim_concepts, "CONCEPTS", {}).get(quiz_id) if course_id == "selim" else None
        if concept:
            kid = quiz_id + "k"
            groups.append({"id": kid, "title": quiz_title.split(" · ")[0] + " · Concept Quiz", "courseId": course_id})
            add_concept_quiz(kid, concept)

if errors:
    print("HATALAR:\n  " + "\n  ".join(errors))
    sys.exit(1)

out = ROOT.parent / "js" / "seed.js"
data = {"version": SEED_VERSION, "courses": courses, "groups": groups, "questions": questions}
out.write_text("// Bu dosya tools/build_seed.py tarafından üretildi; elle düzenlemeyin.\nexport const SEED = "
               + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
from collections import Counter
mcs = [q["answer"] for q in questions if q["type"] == "mc"]
tfs = [q["answer"] for q in questions if q["type"] == "tf"]
print("Şık dağılımı:", dict(sorted(Counter("ABCDE"[a] for a in mcs).items())), "| D/Y:", dict(Counter("Doğru" if a else "Yanlış" for a in tfs)))
for c in courses:
    gs = [g for g in groups if g["courseId"] == c["id"]]
    ids = {g["id"] for g in gs}
    print(f'{c["title"]}: {len(gs)} quiz, {sum(1 for q in questions if q["groupId"] in ids)} soru')
    for g in gs:
        qs = [q for q in questions if q["groupId"] == g["id"]]
        kinds = ", ".join(f"{t}:{sum(1 for q in qs if q['type'] == t)}" for t in ("output", "tf", "mc") if any(q["type"] == t for q in qs))
        print(f'   {g["title"]}: {len(qs)} ({kinds})')

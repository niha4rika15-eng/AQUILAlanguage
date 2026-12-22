"""Backend API tests for Aquila language learning app."""
import os
import uuid
from pathlib import Path
import pytest
import requests

# Load REACT_APP_BACKEND_URL from frontend/.env if not present in env
if "REACT_APP_BACKEND_URL" not in os.environ:
    env_path = Path(__file__).resolve().parents[2] / "frontend" / ".env"
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                os.environ["REACT_APP_BACKEND_URL"] = line.split("=", 1)[1].strip()
                break

BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"

EXPECTED_LANGS = {"it", "es", "de", "fr", "zh", "ja", "mr"}
EXPECTED_UNIT_IDS = {"basics", "greetings", "food", "travel", "family", "numbers", "colors"}


# --------- Root ---------
class TestRoot:
    def test_root_welcome(self):
        r = requests.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("app") == "Aquila"
        assert "message" in data


# --------- Languages ---------
class TestLanguages:
    def test_list_languages_all_7(self):
        r = requests.get(f"{API}/languages")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 7
        codes = {l["code"] for l in data}
        assert codes == EXPECTED_LANGS
        for l in data:
            for k in ["code", "name", "flag", "bcp47", "greeting"]:
                assert k in l and l[k], f"Missing/empty field {k} in language {l}"

    def test_get_language_it(self):
        r = requests.get(f"{API}/languages/it")
        assert r.status_code == 200
        data = r.json()
        assert data["code"] == "it"
        assert data["name"] == "Italian"
        assert data["bcp47"] == "it-IT"

    def test_get_language_invalid(self):
        r = requests.get(f"{API}/languages/xx")
        assert r.status_code == 404


# --------- Curriculum ---------
class TestCurriculum:
    @pytest.mark.parametrize("code", ["it", "es", "ja"])
    def test_curriculum_has_7_units(self, code):
        r = requests.get(f"{API}/curriculum/{code}")
        assert r.status_code == 200
        units = r.json()
        assert isinstance(units, list)
        assert len(units) == 7
        for u in units:
            assert "id" in u
            assert "title" in u
            assert "icon" in u
            assert isinstance(u["exercises"], list) and len(u["exercises"]) > 0

    def test_curriculum_invalid_lang(self):
        r = requests.get(f"{API}/curriculum/invalid")
        assert r.status_code == 404

    def test_all_7_languages_have_curriculum_with_7_units_each_6_ex(self):
        for code in EXPECTED_LANGS:
            r = requests.get(f"{API}/curriculum/{code}")
            assert r.status_code == 200, f"Missing curriculum for {code}"
            units = r.json()
            assert len(units) == 7, f"Expected 7 units for {code}, got {len(units)}"
            unit_ids = {u["id"] for u in units}
            assert unit_ids == EXPECTED_UNIT_IDS, f"For {code} unit ids mismatch: {unit_ids}"
            for u in units:
                assert len(u["exercises"]) == 6, f"{code}/{u['id']} expected 6 exercises, got {len(u['exercises'])}"

    def test_every_unit_has_build_exercise_it(self):
        r = requests.get(f"{API}/curriculum/it")
        assert r.status_code == 200
        units = r.json()
        for u in units:
            build = [e for e in u["exercises"] if e.get("type") == "build"]
            assert len(build) >= 1, f"Unit {u['id']} has no build exercise"
            b = build[0]
            # Required build fields
            assert b["type"] == "build"
            assert isinstance(b.get("phrase"), str) and b["phrase"]
            assert isinstance(b.get("translation"), str) and b["translation"]
            assert isinstance(b.get("target_words"), list) and len(b["target_words"]) > 0
            assert isinstance(b.get("distractors"), list)
            assert "phonetic" in b  # phonetic field may be None or string

    def test_build_exercise_structure_all_langs(self):
        for code in EXPECTED_LANGS:
            r = requests.get(f"{API}/curriculum/{code}")
            assert r.status_code == 200
            units = r.json()
            for u in units:
                for e in u["exercises"]:
                    if e.get("type") == "build":
                        assert isinstance(e["target_words"], list) and len(e["target_words"]) > 0
                        assert isinstance(e["distractors"], list)

    def test_basics_unit_6th_is_build_for_it(self):
        """P1 feature: 6th exercise (index 5) of Italian Basics unit is a build task."""
        r = requests.get(f"{API}/curriculum/it")
        assert r.status_code == 200
        units = r.json()
        basics = next(u for u in units if u["id"] == "basics")
        assert len(basics["exercises"]) == 6
        assert basics["exercises"][5]["type"] == "build"

    def test_numbers_unit_content(self):
        """Numbers unit contains numeric words for each lang."""
        expectations = {
            "it": {"uno", "due", "tre"},
            "de": {"eins", "zwei"},
            "es": {"uno", "dos"},
            "fr": {"un", "deux"},
            "zh": {"一", "二"},
            "ja": {"一", "二"},
            "mr": {"एक", "दोन"},
        }
        for code, must_contain in expectations.items():
            r = requests.get(f"{API}/curriculum/{code}")
            assert r.status_code == 200
            units = r.json()
            nums = next(u for u in units if u["id"] == "numbers")
            assert nums["icon"] == "hash"
            phrases = {e["phrase"] for e in nums["exercises"]}
            # target_phrase may contain multi-word for build; check any exercise phrase contains expected number
            joined = " ".join(phrases)
            for word in must_contain:
                assert word in joined, f"{code} numbers unit missing '{word}'. Phrases: {phrases}"

    def test_colors_unit_content(self):
        """Colors unit contains color words per language."""
        expectations = {
            "it": {"rosso", "blu", "verde"},
            "es": {"rojo", "azul", "verde"},
            "de": {"rot", "blau", "grün"},
            "fr": {"rouge", "bleu", "vert"},
            "zh": {"红", "蓝"},
            "ja": {"赤", "青"},
            "mr": {"लाल", "निळा"},
        }
        for code, must_contain in expectations.items():
            r = requests.get(f"{API}/curriculum/{code}")
            assert r.status_code == 200
            units = r.json()
            colors = next(u for u in units if u["id"] == "colors")
            assert colors["icon"] == "palette"
            joined = " ".join(e["phrase"] for e in colors["exercises"])
            for word in must_contain:
                assert word in joined, f"{code} colors unit missing '{word}'. Got: {joined}"

    def test_exercise_types_valid(self):
        """All exercise types are one of listen|speak|build."""
        allowed = {"listen", "speak", "build"}
        for code in EXPECTED_LANGS:
            r = requests.get(f"{API}/curriculum/{code}")
            units = r.json()
            for u in units:
                for e in u["exercises"]:
                    assert e["type"] in allowed


# --------- Progress ---------
class TestProgress:
    def test_post_progress_and_get(self):
        device_id = f"TEST_{uuid.uuid4().hex[:10]}"
        payload = {
            "device_id": device_id,
            "language": "it",
            "unit_id": "basics",
            "exercise_index": 0,
            "correct": True,
            "xp_earned": 10,
        }
        r = requests.post(f"{API}/progress", json=payload)
        assert r.status_code == 200
        assert r.json() == {"ok": True}

        # Verify persisted
        r2 = requests.get(f"{API}/progress/{device_id}")
        assert r2.status_code == 200
        rows = r2.json()
        assert isinstance(rows, list) and len(rows) >= 1
        row = rows[0]
        # Ensure no MongoDB _id leaks
        assert "_id" not in row
        assert row["device_id"] == device_id
        assert row["language"] == "it"
        assert row["unit_id"] == "basics"
        assert row["correct"] is True
        assert row["xp_earned"] == 10

    def test_progress_default_xp(self):
        device_id = f"TEST_{uuid.uuid4().hex[:10]}"
        # xp_earned is optional (default 0)
        payload = {
            "device_id": device_id,
            "language": "es",
            "unit_id": "greetings",
            "exercise_index": 2,
            "correct": False,
        }
        r = requests.post(f"{API}/progress", json=payload)
        assert r.status_code == 200

    def test_get_progress_empty_returns_list(self):
        r = requests.get(f"{API}/progress/TEST_nonexistent_{uuid.uuid4().hex[:8]}")
        assert r.status_code == 200
        assert r.json() == []

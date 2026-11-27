"""Las muestras de la librería de secciones son el contrato entre frontend y backend.

Los archivos los genera `pnpm build:catalog` desde `frontend/packages/sections`.
Si una muestra deja de validar, el agente tampoco podrá crear esa página.
"""

import json
from pathlib import Path

import pytest

from apps.pages.domain import document as doc
from apps.pages.domain.facts import find_unsupported_claims

SCHEMA_DIR = Path(__file__).resolve().parent.parent / "schema"
SCHEMA = json.loads((SCHEMA_DIR / "page-document.schema.json").read_text())
CATALOG = json.loads((SCHEMA_DIR / "catalog.json").read_text())
DOCUMENTS_DIR = SCHEMA_DIR / "fixtures" / "documents"
FACTS_DIR = SCHEMA_DIR / "fixtures" / "facts"

FIXTURES = sorted(DOCUMENTS_DIR.glob("*.json"))


def test_fixtures_exist():
    """Sin muestras generadas no hay nada que comprobar: el catálogo quedó a medias."""
    assert FIXTURES, f"No hay muestras en {DOCUMENTS_DIR}"


@pytest.mark.parametrize("fixture", FIXTURES, ids=lambda path: path.stem)
def test_fixture_validates_against_generated_schema(fixture: Path):
    doc.validate(json.loads(fixture.read_text()), SCHEMA)


def test_fixtures_cover_every_section_type():
    """Los fixtures juntos usan los trece tipos del catálogo."""
    used = {
        section["type"]
        for fixture in FIXTURES
        for section in json.loads(fixture.read_text())["sections"]
    }
    available = {section["type"] for section in CATALOG["sections"]}
    assert used == available


@pytest.mark.parametrize("fixture", FIXTURES, ids=lambda path: path.stem)
def test_fixtures_pass_the_facts_rule(fixture: Path):
    """find_unsupported_claims devuelve vacío cuando los hechos del cliente incluyen sus números."""
    document = json.loads(fixture.read_text())
    client_facts = json.loads((FACTS_DIR / fixture.name).read_text())
    assert find_unsupported_claims(document, client_facts) == []


@pytest.mark.parametrize("fixture", FIXTURES, ids=lambda path: path.stem)
def test_fixture_library_version_matches_the_catalog(fixture: Path):
    assert json.loads(fixture.read_text())["library"] == CATALOG["library"]

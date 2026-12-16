"""Offline regression tests for records without a citable external ID."""

import json
import unittest
from contextlib import chdir
from io import BytesIO
from tempfile import TemporaryDirectory
from unittest.mock import patch

# util.py opens and expires the on-disk cache at import time. Keep tests
# independent of the real cache, even when run in a checkout of the site.
_test_dir = TemporaryDirectory()
with chdir(_test_dir.name):
    from plugins import orcid


def tearDownModule():
    orcid.cache.close()
    _test_dir.cleanup()


class OrcidDates(unittest.TestCase):
    def test_publication_date(self):
        year = {"year": {"value": "2006"}}
        month = dict(year, month={"value": "09"})
        for date, expected in [
            (year, "2006-01-01"),
            (month, "2006-09-01"),
            (dict(month, day={"value": "24"}), "2006-09-24"),
            (None, None),
            ({"year": {"value": "unknown"}}, None),
        ]:
            with self.subTest(date=date):
                self.assertEqual(orcid.publication_date([
                    {"publication-date": None}, {"publication-date": date}
                ]), expected)

    @patch("plugins.orcid.urlopen")
    def test_import_timestamps_are_never_publication_dates(self, request):
        stamp = {"value": 1653523200000}

        def record(year=None, eid=None):
            summary = {"last-modified-date": stamp, "created-date": stamp,
                       "title": {"title": {"value": "Paper"}}}
            if year:
                summary["publication-date"] = {"year": {"value": year}}
            if eid:
                summary["external-ids"] = {"external-id": [{
                    "external-id-type": "eid", "external-id-value": eid,
                    "external-id-relationship": "self",
                }]}
            return {"work-summary": [summary], "last-modified-date": stamp}

        response = {"group": [record("2012"), record(), record("1997", "abc")]}
        request.return_value = BytesIO(json.dumps(response).encode())
        dated, undated, alias = orcid.main({
            "orcid": "example", "scopus": {"abc": {"id": "doi:example"}},
        })
        self.assertEqual(dated["date"], "2012-01-01")
        self.assertNotIn("date", undated)
        self.assertEqual(alias["id"], "doi:example")
        self.assertNotIn("scopus", dated)
        self.assertNotIn("date", alias)  # Do not override the DOI's precise date.

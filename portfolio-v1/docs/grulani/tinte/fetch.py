"""Fetch the original CC0 maps for the offline scene. No network use in the site."""

import hashlib
import json
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from zipfile import ZipFile

target = Path(sys.argv[1])
target.mkdir(parents=True, exist_ok=True)
for item in json.loads(Path(__file__).with_name("materials.json").read_text()):
    file = target / item["file"]
    if not file.exists():
        request = Request(item["url"], headers={"User-Agent": "GrulaniMaterialPreview/1.0"})
        with urlopen(request, timeout=60) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != item["sha256"]:
            raise ValueError(f"Unexpected download for {file}")
        file.write_bytes(data)
    if hashlib.sha256(file.read_bytes()).hexdigest() != item["sha256"]:
        raise ValueError(f"Unexpected content in {file}")
    if item["files"]:
        with ZipFile(file) as package:
            directory = file.with_suffix("")
            directory.mkdir(exist_ok=True)
            for name in item["files"]:
                (directory / name).write_bytes(package.read(name))
    print("Verified", file.name)

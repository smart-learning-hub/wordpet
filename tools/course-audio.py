"""Render MP3 audio from the listening transcripts for selected knowledge points."""
import argparse
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[1]
DATA_SCRIPT = """
require('./course/curriculum.js');
require('./course/specialisms.js');
require('./course/batch-001.js');
process.stdout.write(JSON.stringify(WPCurriculum.lessons));
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="+", help="Knowledge point IDs to synthesize")
    parser.add_argument("--replace", action="store_true", help="Replace existing selected audio files")
    args = parser.parse_args()
    points = {
        point["id"]: point
        for point in json.loads(subprocess.check_output(["node", "-e", DATA_SCRIPT], cwd=ROOT))
    }
    clips = {}
    for point_id in args.ids:
        if point_id not in points:
            parser.error(f"unknown knowledge point: {point_id}")
        listening = [q for q in points[point_id]["questions"] if q["skill"] == "listening"]
        if not listening:
            parser.error(f"no listening exercise: {point_id}")
        for question in listening:
            path = question["audioFile"]
            if not re.fullmatch(r"course/[a-z0-9-]+\.mp3", path):
                parser.error(f"invalid audio file: {path}")
            transcript = question["transcript"]
            if not transcript.strip():
                parser.error(f"empty transcript: {path}")
            if clips.setdefault(path, transcript) != transcript:
                parser.error(f"conflicting transcripts: {path}")
            if (ROOT / path).exists() and not args.replace:
                parser.error(f"audio already exists: {path}")

    with TemporaryDirectory(prefix=".audio-", dir=ROOT / "course") as directory:
        scratch = Path(directory)
        script = scratch / "transcript.txt"
        for path, transcript in clips.items():
            script.write_text(transcript.replace("’", "'"), encoding="utf-8")
            output = scratch / Path(path).name
            source = f"flite=textfile={script.relative_to(ROOT)}:voice=slt"
            subprocess.run(
                ["ffmpeg", "-nostdin", "-loglevel", "error", "-threads", "1",
                 "-filter_threads", "1", "-f", "lavfi", "-i", source,
                 "-codec:a", "libmp3lame", "-q:a", "5", str(output)],
                cwd=ROOT, check=True,
            )
        for path in clips:
            (scratch / Path(path).name).replace(ROOT / path)
            print(path)


if __name__ == "__main__":
    main()

"""Render one local OmniVoice WAV per slide from the Node lecture preparation JSON."""

import argparse
from importlib.metadata import version
import json
import os
from pathlib import Path


def main():
    """Write unmarked WAVs to a scratch directory for listening and cue review."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path, help="JSON emitted by build-lectures.cjs")
    parser.add_argument("weights", type=Path, help="local OmniVoice snapshot directory")
    parser.add_argument("output", type=Path, help="existing scratch directory")
    parser.add_argument("--voice", default="female, middle-aged")
    parser.add_argument("--language", default="uk")
    parser.add_argument("--threads", type=int, default=6)
    args = parser.parse_args()

    os.environ["HF_HUB_OFFLINE"] = "1"
    os.environ["TRANSFORMERS_OFFLINE"] = "1"
    import re
    import soundfile
    import torch
    from omnivoice import OmniVoice

    slides = json.loads(args.plan.read_text(encoding="utf-8-sig"))
    for slide in slides:
        if not re.fullmatch(r"[a-z][a-z0-9-]{0,63}", slide["slideId"]):
            raise ValueError("Invalid slide identifier")
        target = args.output / (slide["slideId"] + ".wav")
        if target.exists():
            raise FileExistsError(target)

    torch.set_num_threads(args.threads)
    print(f"OmniVoice {version('omnivoice')}, torch {torch.__version__}, CPU, "
          f"{args.language}, voice design: {args.voice}", flush=True)
    model = OmniVoice.from_pretrained(
        str(args.weights.resolve(strict=True)), device_map="cpu", dtype=torch.float32,
        local_files_only=True,
    )
    for slide in slides:
        torch.manual_seed(36)
        narration = "\n\n".join(block["narration"] for block in slide["blocks"])
        print(f"Rendering {slide['slideId']}", flush=True)
        audio = model.generate(text=narration, language=args.language, instruct=args.voice,
                               speed=0.95, num_step=24)[0]
        target = args.output / (slide["slideId"] + ".wav")
        soundfile.write(target, audio, model.sampling_rate, subtype="PCM_16")
        print(f"{target.name}: {len(audio) / model.sampling_rate:.3f} s", flush=True)


if __name__ == "__main__":
    main()

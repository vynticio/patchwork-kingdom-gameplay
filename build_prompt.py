import json, sys

OPACITY = {
    "sky": "OPACITY: this is the rearmost plane — render it 100% opaque edge to edge, no transparent or alpha regions anywhere, no checkerboard pattern. No text or logos embedded.",
    "farBg": "OPACITY: isolated depth plane for parallax compositing — the skyline and everything below it fully opaque, but the entire area ABOVE the skyline silhouette must be 100% transparent alpha (no sky, no clouds, no color), so the sky layer behind shows through. Output as PNG with real transparency. No text or logos embedded.",
    "midGround": "OPACITY: isolated midground depth plane — ONLY the buildings on the left and right sides are opaque; the entire center gap between them and everything above the rooflines must be 100% transparent alpha so the skyline and sky layers behind show through. Output as PNG with real transparency. No text or logos embedded except the legible panels noted above.",
    "foreground": "OPACITY: isolated foreground depth plane — ONLY the ground strip along the bottom and the figures/props standing on it are opaque; everything above the ground and between the figures must be 100% transparent alpha so all layers behind show through. Output as PNG with real transparency. No text or logos embedded.",
}

EXTRA_NEG = "painted sky, opaque background, transparency checkerboard"

def layer_type(id_):
    for t in OPACITY:
        if id_.endswith("_" + t):
            return t
    return None

def build(id_):
    prompts = json.load(open("docs/assets/prompts.json"))
    d = next(x for x in prompts if x["id"] == id_)
    lt = layer_type(id_)
    p = d["prompt"]
    # strip the manifest's generic opacity line and the trailing "no text" sentence if present
    p = p.replace(" Isolated depth plane on a transparent or flat background for parallax compositing.", "")
    # remove trailing generic "No text or logos embedded..." since OPACITY block re-adds its own version
    import re
    p = re.sub(r"\s*No text or logos embedded[^.]*\.$", "", p)
    p = p.strip() + " " + OPACITY[lt]
    neg = d["negativePrompt"] + ", " + EXTRA_NEG
    return {
        "id": id_,
        "expectedPath": d["expectedPath"],
        "prompt": p,
        "negativePrompt": neg,
    }

if __name__ == "__main__":
    print(json.dumps(build(sys.argv[1]), indent=2))

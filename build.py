# -*- coding: utf-8 -*-
"""Assemble the single-file offline app from css + shell + js parts + snapshot."""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
JS_ORDER = ["01-core.js", "02-ex.js", "03-screens.js", "04-ana-a.js", "05-ana-land.js", "06-ana-food.js",
            "07-ana-live.js", "08-ana-trade.js", "09-ana-change.js", "10-ana-quality.js", "11-ana-rank.js",
            "13-ana-gaps.js", "14-ana-struct.js", "15-ana-trade2.js", "16-ana-live2.js", "17-ana-food2.js", "18-sim-extra.js",
            "12-shell.js"]


def main():
    css = open(os.path.join(HERE, "app.css"), encoding="utf-8").read()
    shell = open(os.path.join(HERE, "shell.html"), encoding="utf-8").read()
    snap = open(os.path.join(HERE, "snapshot.json"), encoding="utf-8").read()
    js = "\n".join(open(os.path.join(HERE, "js", f), encoding="utf-8").read() for f in JS_ORDER)
    # keep the embedded JSON safe inside a <script> tag
    snap = snap.replace("</", "<\\/")
    out = shell.replace("__CSS__", css).replace("__DATA__", snap).replace("__JS__", js)
    path = os.path.join(HERE, "Egypt-FAO.html")
    open(path, "w", encoding="utf-8").write(out)
    print("wrote", path, len(out.encode("utf-8")), "bytes;", len(js.splitlines()), "js lines")


if __name__ == "__main__":
    main()

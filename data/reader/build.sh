#!/bin/bash
# Makes letters.wasm from letters.c. Needs clang and wasm-ld (LLVM 15 or newer), nothing else.
cd "$(dirname "$0")"; clang --target=wasm32 -O3 -msimd128 -mbulk-memory -mnontrapping-fptoint -ffast-math -fno-finite-math-only -nostdlib -fvisibility=hidden -Wall -Wextra -Wno-unused-function -Wl,--no-entry -Wl,--import-memory -Wl,--initial-memory=1048576 -Wl,--max-memory=1073741824 -Wl,--export=__heap_base -Wl,--strip-all -o ${1:-letters.wasm} letters.c && ls -l ${1:-letters.wasm} | awk '{print $5, "bytes"}'

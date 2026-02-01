export async function getWasmResult() {
  const memory = new WebAssembly.Memory({ initial: 1 });

  const importObject = {
    js: {
      mem: memory,
    },
    console: {
      log: () => {
        console.log("Just logging something");
      },
      error: () => {
        console.log("I am just error");
      },
    },
  };
  const response = await fetch("sum2.wasm");
  const buffer = await response.arrayBuffer();

  await WebAssembly.instantiate(buffer, importObject);
  // const sumFunction = wasm.instance.exports.sum as CallableFunction;
  // const wasmMemory = wasm.instance.exports.mem as WebAssembly.Memory;
  const uint8Array = new Uint8Array(memory.buffer, 0, 2);
  const hiText = new TextDecoder().decode(uint8Array);
  // const hiText = sumFunction(2, 8);
  // console.log(hiText);
  return hiText;
}

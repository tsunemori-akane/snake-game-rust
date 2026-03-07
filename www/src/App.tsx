import { useEffect, useState } from "react";
import "./App.css";
import __wbg_init, { World, Direction, type InitOutput } from "snake_game";
import useCanvas from "./useCanvas/canvasHook";
import { rnd } from "@/utils/rnd.ts";
function App() {
  const [canvas_width, setWidth] = useState<number>(0);
  const [head_index, setHeadIndex] = useState<number>(0);
  const [gameStatus, setGameStatus] = useState<string>("play");
  const [world, setWorld] = useState<World | null>(null);
  const [wasmObj, setWasmObj] = useState<InitOutput | null>(null);
  const CELL_SIZE = 20;
  const contextType = "2d";
  const SPEED = 20;
  const WORLD_WIDTH = 12;
  const SNAME_SPAWN_IDX = rnd(WORLD_WIDTH * WORLD_WIDTH);
  let tick = 1;
  useEffect(() => {
    __wbg_init().then((wasm) => {
      const _world = World.new(WORLD_WIDTH, SNAME_SPAWN_IDX);
      const _w = _world.width() * CELL_SIZE;
      setWasmObj(wasm);
      setWidth(_w);
      setWorld(_world);
    });
  }, []);
  useEffect(() => {
    if (world) {
      window.addEventListener("keydown", handlePressArrowKey);
      return () => {
        window.removeEventListener("keydown", handlePressArrowKey);
      };
    }
  }, [world]);
  function handlePressArrowKey(event: KeyboardEvent) {
    switch (event.code) {
      case "ArrowUp":
        world?.change_snake_dir(Direction.Up);
        break;
      case "ArrowRight":
        world?.change_snake_dir(Direction.Right);
        break;
      case "ArrowDown":
        world?.change_snake_dir(Direction.Down);
        break;
      case "ArrowLeft":
        world?.change_snake_dir(Direction.Left);
        break;
    }
  }
  function drawWorld(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();

    for (let x = 0; x < canvas_width + 1; x++) {
      ctx.moveTo(CELL_SIZE * x, 0);
      ctx.lineTo(CELL_SIZE * x, canvas_width * CELL_SIZE);
    }

    for (let y = 0; y < canvas_width + 1; y++) {
      ctx.moveTo(0, CELL_SIZE * y);
      ctx.lineTo(canvas_width * CELL_SIZE, CELL_SIZE * y);
    }

    ctx.stroke();
  }

  function drawReward(ctx: CanvasRenderingContext2D) {
    const idx = world!.reward_cell();
    const worldWidth = world!.width();
    const col = idx % worldWidth;
    const row = Math.floor(idx / worldWidth);
    ctx.fillStyle = "#986d10";
    ctx.beginPath();
    ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    ctx.stroke();
  }
  function drawSnake(ctx: CanvasRenderingContext2D) {
    const snakeCells = new Uint32Array(
      wasmObj!.memory.buffer,
      world?.snake_cells(),
      world?.snake_length(),
    );
    const worldWidth = world!.width();
    snakeCells?.forEach((cellIdx, i) => {
      const col = cellIdx % worldWidth;
      const row = Math.floor(cellIdx / worldWidth);
      ctx.fillStyle = i === 0 ? "#7878db" : "#000000";
      ctx.beginPath();
      ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    });

    ctx.stroke();
  }

  function paint(ctx: CanvasRenderingContext2D) {
    drawWorld(ctx);
    drawSnake(ctx);
    drawReward(ctx);
  }
  const draw = (ctx: CanvasRenderingContext2D, frameCount: number): void => {
    if (world) {
      if (tick + Math.floor(frameCount / (SPEED * tick)) > tick) {
        tick += 1;
        ctx.clearRect(
          0,
          0,
          canvasRef.current!.width,
          canvasRef.current!.height,
        );
        paint(ctx);
        world.step();
        setHeadIndex(world?.snake_head_idx());
      }
    }
  };
  const canvasRef = useCanvas({ contextType, draw });

  function handlePlayBtn() {
    const gameStatus = world!.game_status();
    if (gameStatus === undefined) {
      world?.start_game();
      setGameStatus(world!.game_status_text());
    } else {
      location.reload();
    }
  }

  function reset() {}
  return (
    <div>
      <p className="text-[#131313]">Head {head_index}</p>
      <div className="flex items-center justify-around">
        <div className="text-[#000000]">status: </div>
        <button className="bg-gray-400!" onClick={() => handlePlayBtn()}>
          {gameStatus}
        </button>
      </div>
      <canvas ref={canvasRef} width={canvas_width} height={canvas_width} />
    </div>
  );
}

export default App;

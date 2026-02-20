import { useEffect, useState } from "react";
import "./App.css";
import __wbg_init, { World } from "snake_game";
import useCanvas from "./useCanvas/canvasHook";

function App() {
  const [canvas_width, setWidth] = useState<number>(0);
  const [head_index, setHeadIndex] = useState<number>(0);
  const [world, setWorld] = useState<World | null>(null);
  const CELL_SIZE = 20;
  const contextType = "2d";
  const SPEED = 30;
  const WORLD_WIDTH = 12;
  const SNAME_SPAWN_IDX = Date.now() % (WORLD_WIDTH * WORLD_WIDTH);
  let tick = 1;
  useEffect(() => {
    __wbg_init().then((_) => {
      const _world = World.new(WORLD_WIDTH, SNAME_SPAWN_IDX);
      const _w = _world.width() * CELL_SIZE;
      setWidth(_w);
      setWorld(_world);
    });
  }, []);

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

  function drawSnake(ctx: CanvasRenderingContext2D) {
    const worldWidth = world!.width();
    const snakeIdx = world!.snake_head_idx();
    const col = snakeIdx % worldWidth;
    const row = Math.floor(snakeIdx / worldWidth);

    ctx.beginPath();
    ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);

    ctx.stroke();
  }

  function paint(ctx: CanvasRenderingContext2D) {
    drawWorld(ctx);
    drawSnake(ctx);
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
        world.update();
        setHeadIndex(world?.snake_head_idx());
      }
    }
  };
  const canvasRef = useCanvas({ contextType, draw });
  return (
    <div>
      <p className="text-[#131313]">Head {head_index}</p>
      <canvas ref={canvasRef} width={canvas_width} height={canvas_width} />
    </div>
  );
}

export default App;

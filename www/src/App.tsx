import { useEffect, useState } from "react";
import "./App.css";
import __wbg_init, { World } from "snake_game";
import Canvas from "./useCanvas/canvas";

function App() {
  const [canvas_width, setWidth] = useState<number>(0);
  const [world, setWorld] = useState<World | null>(null);
  const CELL_SIZE = 20;
  useEffect(() => {
    __wbg_init().then((_) => {
      const _world = World.new();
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
  const componentDraw = (ctx: CanvasRenderingContext2D): void => {
    if (world) {
      drawWorld(ctx);
      drawSnake(ctx);
    }
  };

  return (
    <div>
      <p className="text-[#131313]">Head {world?.snake_head_idx()}</p>
      <Canvas
        contextType="2d"
        draw={componentDraw}
        width={canvas_width}
        height={canvas_width}
      />
    </div>
  );
}

export default App;

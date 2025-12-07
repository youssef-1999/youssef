import { useEffect } from "react";

export default function SplineScene() {
  useEffect(() => {
    // Wait until the script loads
    const script = document.createElement("script");
    script.src = "https://assets.codepen.io/9589/spline.runtime.min.js";
    script.async = true;

    script.onload = () => {
      if (window.SpeRuntime && window.SpeRuntime.Application) {
        const app = new window.SpeRuntime.Application();
        app.start("https://assets.codepen.io/9589/scene.gltf");
      }
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div id="container" className="absolute inset-0 w-screen h-screen -z-10">
      <canvas id="canvas3d" className="w-full h-full bg-transparent" />
      <a
        className="spline-watermark absolute bottom-4 right-4 w-8 h-8 z-20 hidden hover:opacity-80"
        href="https://spline.design"
      >
        <img
          src="https://spline.design/_assets/_images/icon_favicon32x32.png"
          alt="Spline"
          className="w-full h-full"
        />
      </a>
    </div>
  );
}

"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cn } from "@/lib/utils";

type MouseRef = React.RefObject<{ x: number; y: number }>;

interface ShaderProps {
  source: string;
  uniforms: Uniforms;
  maxFps?: number;
  mouseRef?: MouseRef;
  words?: string[];
  wordDuration?: number;
}

type Uniforms = {
  [key: string]: {
    value: number[] | number[][] | number;
    type: string;
  };
};

interface DotMatrixProps {
  colors?: number[][];
  opacities?: number[];
  totalSize?: number;
  dotSize?: number;
  shader?: string;
  center?: ("x" | "y")[];
  mouseRef?: MouseRef;
  words?: string[];
  wordDuration?: number;
}

/** Paleta roxa da ZEDD (ver src/config/colors.ts) em RGB 0-255. */
const ZEDD_DOT_COLORS: number[][] = [
  [57, 0, 103], // purple900
  [176, 99, 255], // purple500
  [208, 163, 255], // purple300
];

/**
 * Rasteriza uma palavra num canvas offscreen e devolve uma DataTexture
 * (canal alpha como máscara 0..1) usada para "desenhar" a palavra na
 * grade de pontos do shader. Linha 0 do canvas = topo, o que já bate
 * com a convenção de uv usada no fragment shader (sem precisar de flip).
 */
function createWordMaskTexture(word: string, width = 512, height = 128): THREE.DataTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, width, height);

  if (word) {
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let fontSize = height * 0.55;
    ctx.font = `900 ${fontSize}px Arial, sans-serif`;
    const maxWidth = width * 0.88;
    const textWidth = ctx.measureText(word).width;
    if (textWidth > maxWidth) {
      fontSize *= maxWidth / textWidth;
      ctx.font = `900 ${fontSize}px Arial, sans-serif`;
    }
    ctx.fillText(word, width / 2, height / 2 + 1);
  }

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const data = new Float32Array(width * height);
  for (let i = 0; i < width * height; i++) {
    data[i] = imgData[i * 4 + 3] / 255;
  }

  const texture = new THREE.DataTexture(data, width, height, THREE.RedFormat, THREE.FloatType);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

export const CanvasRevealEffect = ({
  animationSpeed = 3,
  opacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  colors = ZEDD_DOT_COLORS,
  containerClassName,
  dotSize,
  showGradient = true,
  reverse = false,
  mouseRef,
  words,
  wordDuration = 2.5,
}: {
  animationSpeed?: number;
  opacities?: number[];
  colors?: number[][];
  containerClassName?: string;
  dotSize?: number;
  showGradient?: boolean;
  reverse?: boolean;
  mouseRef?: MouseRef;
  words?: string[];
  wordDuration?: number;
}) => {
  return (
    <div className={cn("h-full relative w-full", containerClassName)}>
      <div className="h-full w-full">
        <DotMatrix
          colors={colors}
          dotSize={dotSize ?? 3}
          opacities={opacities}
          shader={`
            ${reverse ? "u_reverse_active" : "false"}_;
            animation_speed_factor_${animationSpeed.toFixed(1)}_;
          `}
          center={["x", "y"]}
          mouseRef={mouseRef}
          words={words}
          wordDuration={wordDuration}
        />
      </div>
      {showGradient && (
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, var(--ink) 0%, transparent 18%)",
          }}
        />
      )}
    </div>
  );
};

const DotMatrix: React.FC<DotMatrixProps> = ({
  colors = ZEDD_DOT_COLORS,
  opacities = [0.04, 0.04, 0.04, 0.04, 0.04, 0.08, 0.08, 0.08, 0.08, 0.14],
  totalSize = 20,
  dotSize = 2,
  shader = "",
  center = ["x", "y"],
  mouseRef,
  words,
  wordDuration = 2.5,
}) => {
  const uniforms = useMemo(() => {
    let colorsArray = [
      colors[0], colors[0], colors[0],
      colors[0], colors[0], colors[0],
    ];
    if (colors.length === 2) {
      colorsArray = [
        colors[0], colors[0], colors[0],
        colors[1], colors[1], colors[1],
      ];
    } else if (colors.length === 3) {
      colorsArray = [
        colors[0], colors[0],
        colors[1], colors[1],
        colors[2], colors[2],
      ];
    }
    return {
      u_colors: {
        value: colorsArray.map((color) => [
          color[0] / 255,
          color[1] / 255,
          color[2] / 255,
        ]),
        type: "uniform3fv",
      },
      u_opacities: { value: opacities, type: "uniform1fv" },
      u_total_size: { value: totalSize, type: "uniform1f" },
      u_dot_size: { value: dotSize, type: "uniform1f" },
      u_reverse: {
        value: shader.includes("u_reverse_active") ? 1 : 0,
        type: "uniform1i",
      },
    };
  }, [colors, opacities, totalSize, dotSize, shader]);

  return (
    <Shader
      source={`
        precision mediump float;
        in vec2 fragCoord;

        uniform float u_time;
        uniform float u_opacities[10];
        uniform vec3 u_colors[6];
        uniform float u_total_size;
        uniform float u_dot_size;
        uniform vec2 u_resolution;
        uniform int u_reverse;
        uniform vec2 u_mouse;
        uniform sampler2D u_word_mask_a;
        uniform sampler2D u_word_mask_b;
        uniform float u_word_mix;

        out vec4 fragColor;

        float PHI = 1.61803398874989484820459;
        float random(vec2 xy) {
            return fract(tan(distance(xy * PHI, xy) * 0.5) * xy.x);
        }
        float map(float value, float min1, float max1, float min2, float max2) {
            return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
        }

        void main() {
            vec2 st = fragCoord.xy;
            ${
              center.includes("x")
                ? "st.x -= abs(floor((mod(u_resolution.x, u_total_size) - u_dot_size) * 0.5));"
                : ""
            }
            ${
              center.includes("y")
                ? "st.y -= abs(floor((mod(u_resolution.y, u_total_size) - u_dot_size) * 0.5));"
                : ""
            }

            float opacity = step(0.0, st.x);
            opacity *= step(0.0, st.y);

            vec2 st2 = vec2(int(st.x / u_total_size), int(st.y / u_total_size));

            float dot_mask = (1.0 - step(u_dot_size / u_total_size, fract(st.x / u_total_size)))
                           * (1.0 - step(u_dot_size / u_total_size, fract(st.y / u_total_size)));

            float frequency = 5.0;
            float show_offset = random(st2);
            float rand = random(st2 * floor((u_time / frequency) + show_offset + frequency));
            opacity *= u_opacities[int(rand * 10.0)];
            opacity *= dot_mask;

            vec3 color = u_colors[int(show_offset * 6.0)];

            float animation_speed_factor = 0.5;
            vec2 center_grid = u_resolution / 2.0 / u_total_size;
            float dist_from_center = distance(center_grid, st2);

            float timing_offset_intro = dist_from_center * 0.01 + (random(st2) * 0.15);

            float max_grid_dist = distance(center_grid, vec2(0.0, 0.0));
            float timing_offset_outro = (max_grid_dist - dist_from_center) * 0.02 + (random(st2 + 42.0) * 0.2);

            float current_timing_offset;
            if (u_reverse == 1) {
                current_timing_offset = timing_offset_outro;
                opacity *= 1.0 - step(current_timing_offset, u_time * animation_speed_factor);
                opacity *= clamp((step(current_timing_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);
            } else {
                current_timing_offset = timing_offset_intro;
                opacity *= step(current_timing_offset, u_time * animation_speed_factor);
                opacity *= clamp((1.0 - step(current_timing_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);
            }

            vec2 mouse_cell = u_mouse / u_total_size;
            float mouse_dist = distance(st2, mouse_cell);
            float mouse_glow = smoothstep(7.0, 0.0, mouse_dist) * dot_mask;
            opacity = max(opacity, mouse_glow * 0.95);
            color = mix(color, u_colors[5], mouse_glow);

            vec2 grid_dims = u_resolution / u_total_size;
            vec2 word_uv = clamp(st2 / grid_dims, 0.0, 1.0);
            float word_mask = mix(
                texture(u_word_mask_a, word_uv).r,
                texture(u_word_mask_b, word_uv).r,
                u_word_mix
            ) * dot_mask;
            opacity = clamp(opacity + word_mask * 0.85, 0.0, 1.0);
            color = mix(color, u_colors[5], word_mask * 0.9);

            fragColor = vec4(color, opacity);
            fragColor.rgb *= fragColor.a;
        }`}
      uniforms={uniforms}
      maxFps={60}
      mouseRef={mouseRef}
      words={words}
      wordDuration={wordDuration}
    />
  );
};

const ShaderMaterial = ({
  source,
  uniforms,
  mouseRef,
  words,
  wordDuration = 2.5,
}: {
  source: string;
  uniforms: Uniforms;
  mouseRef?: MouseRef;
  words?: string[];
  wordDuration?: number;
}) => {
  const { size } = useThree();
  const ref = useRef<THREE.Mesh>(null);

  const wordTextures = useMemo(() => {
    const list = words && words.length > 0 ? words : [""];
    return list.map((word) => createWordMaskTexture(word));
  }, [words]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const material = ref.current.material as THREE.ShaderMaterial;
    material.uniforms.u_time.value = clock.getElapsedTime();

    const mouse = mouseRef?.current;
    const resX = size.width * 2;
    const resY = size.height * 2;
    if (mouse && mouse.x >= 0 && mouse.x <= 1 && mouse.y >= 0 && mouse.y <= 1) {
      material.uniforms.u_mouse.value.set(mouse.x * resX, mouse.y * resY);
    } else {
      material.uniforms.u_mouse.value.set(-resX, -resY);
    }

    const totalCycle = wordDuration * wordTextures.length;
    const cycleTime = clock.getElapsedTime() % totalCycle;
    const index = Math.floor(cycleTime / wordDuration);
    const nextIndex = (index + 1) % wordTextures.length;
    material.uniforms.u_word_mask_a.value = wordTextures[index];
    material.uniforms.u_word_mask_b.value = wordTextures[nextIndex];
    material.uniforms.u_word_mix.value = (cycleTime % wordDuration) / wordDuration;
  });

  const getUniforms = () => {
    const preparedUniforms: { [key: string]: THREE.IUniform } = {};

    for (const uniformName in uniforms) {
      const uniform = uniforms[uniformName];

      switch (uniform.type) {
        case "uniform1f":
          preparedUniforms[uniformName] = { value: uniform.value };
          break;
        case "uniform1i":
          preparedUniforms[uniformName] = { value: uniform.value };
          break;
        case "uniform1fv":
          preparedUniforms[uniformName] = { value: uniform.value };
          break;
        case "uniform3fv":
          preparedUniforms[uniformName] = {
            value: (uniform.value as number[][]).map((v) =>
              new THREE.Vector3().fromArray(v)
            ),
          };
          break;
        default:
          console.error(`Invalid uniform type for '${uniformName}'.`);
          break;
      }
    }

    preparedUniforms["u_time"] = { value: 0 };
    preparedUniforms["u_resolution"] = {
      value: new THREE.Vector2(size.width * 2, size.height * 2),
    };
    preparedUniforms["u_mouse"] = {
      value: new THREE.Vector2(-size.width * 2, -size.height * 2),
    };
    preparedUniforms["u_word_mask_a"] = { value: wordTextures[0] };
    preparedUniforms["u_word_mask_b"] = { value: wordTextures[0] };
    preparedUniforms["u_word_mix"] = { value: 0 };
    return preparedUniforms;
  };

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
      precision mediump float;
      in vec2 coordinates;
      uniform vec2 u_resolution;
      out vec2 fragCoord;
      void main(){
        float x = position.x;
        float y = position.y;
        gl_Position = vec4(x, y, 0.0, 1.0);
        fragCoord = (position.xy + vec2(1.0)) * 0.5 * u_resolution;
        fragCoord.y = u_resolution.y - fragCoord.y;
      }
      `,
      fragmentShader: source,
      uniforms: getUniforms(),
      glslVersion: THREE.GLSL3,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneFactor,
      // eslint-disable-next-line react-hooks/exhaustive-deps
    });
  }, [size.width, size.height, source]);

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
};

const Shader: React.FC<ShaderProps> = ({ source, uniforms, mouseRef, words, wordDuration }) => {
  return (
    <Canvas className="absolute inset-0 h-full w-full">
      <ShaderMaterial
        source={source}
        uniforms={uniforms}
        mouseRef={mouseRef}
        words={words}
        wordDuration={wordDuration}
      />
    </Canvas>
  );
};

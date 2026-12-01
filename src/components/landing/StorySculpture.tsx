"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { StoryScene } from "./storyModels";

const noScores: number[] = [];

export function StorySculpture({ kind, scores = noScores }: { kind: StoryScene; scores?: number[] }) {
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const position = useTransform(scrollYProgress, [0, 1], [-58, 58]);
  const offset = useTransform(position, (value) => `${value}px`);
  const shift = { transformOrigin: "center", "--story-y": offset };

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      void start();
    }, { rootMargin: "260px" });
    preload.observe(element);

    async function start() {
      try {
        const [three, { buildStoryModel }] = await Promise.all([import("three"), import("./storyModels")]);
        if (cancelled || !element) return;

        const renderer = new three.WebGLRenderer({ alpha: true, antialias: true });
        const camera = new three.OrthographicCamera(-3, 3, 3, -3, 0.1, 30);
        camera.position.set(4.15, kind === "report" ? 6 : 3.35, 6.7);
        camera.lookAt(0, 0, 0);
        const scene = new three.Scene();
        const { group, pose, materials } = buildStoryModel(kind, scores);
        scene.add(group, new three.HemisphereLight("#eefddc", "#2a5144", 2.25));

        const key = new three.DirectionalLight("#e4ffd8", 2.8);
        key.position.set(-3, 6, 4);
        const rim = new three.DirectionalLight("#78f6b0", 2.05);
        rim.position.set(4, 2, -5);
        scene.add(key, rim);

        const canvas = renderer.domElement;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        let inView = false;
        let played = false;
        let contextLost = false;
        let frame = 0;
        let enterAt = -Infinity;
        let interactUntil = -Infinity;
        let pointerX = 0;
        let pointerY = 0;

        const render = (now: number) => {
          if (contextLost) return;
          const still = reduce.matches;
          const progress = still ? 1 : Math.max(0, Math.min(1, (now - enterAt) / 1100));
          group.rotation.y = still ? 0 : group.rotation.y + (0.22 * pointerX - group.rotation.y) * 0.095;
          group.rotation.x = still ? 0 : group.rotation.x + (0.13 * pointerY - group.rotation.x) * 0.095;
          pose(progress);
          renderer.render(scene, camera);
        };

        const tick = (now: number) => {
          frame = 0;
          render(now);
          if (inView && !document.hidden && !contextLost && !reduce.matches && now < Math.max(enterAt + 1100, interactUntil)) {
            frame = requestAnimationFrame(tick);
          }
        };

        const refresh = () => {
          cancelAnimationFrame(frame);
          frame = 0;
          if (inView && !document.hidden) tick(performance.now());
        };

        const fit = () => {
          const { clientWidth: width, clientHeight: height } = element;
          if (!width || !height) return;
          const vertical = 2.1 * Math.max(1, height / width);
          camera.left = -vertical * width / height;
          camera.right = -camera.left;
          camera.top = vertical;
          camera.bottom = -vertical;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.45));
          renderer.setSize(width, height, false);
          render(performance.now());
        };

        const pointer = (event: PointerEvent) => {
          if (event.pointerType === "touch" || reduce.matches) return;
          const rect = element.getBoundingClientRect();
          pointerX = (event.clientX - rect.left) / rect.width * 2 - 1;
          pointerY = (event.clientY - rect.top) / rect.height * 2 - 1;
          interactUntil = performance.now() + 420;
          if (!frame) refresh();
        };
        const settle = () => {
          pointerX = 0;
          pointerY = 0;
          interactUntil = performance.now() + 470;
          if (!frame) refresh();
        };
        const markReady = () => {
          contextLost = false;
          fit();
          element.dataset.rendered = "true";
          refresh();
        };
        const markLost = (event: Event) => {
          event.preventDefault();
          contextLost = true;
          element.removeAttribute("data-rendered");
          refresh();
        };

        const view = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (inView && !played) {
            enterAt = performance.now();
            played = true;
          }
          refresh();
        }, { threshold: 0.25 });
        const resize = new ResizeObserver(fit);
        element.append(canvas);
        view.observe(element);
        resize.observe(element);
        element.addEventListener("pointermove", pointer);
        element.addEventListener("pointerleave", settle);
        document.addEventListener("visibilitychange", refresh);
        reduce.addEventListener("change", refresh);
        canvas.addEventListener("webglcontextlost", markLost);
        canvas.addEventListener("webglcontextrestored", markReady);
        markReady();

        cleanup = () => {
          cancelAnimationFrame(frame);
          view.disconnect();
          resize.disconnect();
          element.removeEventListener("pointermove", pointer);
          element.removeEventListener("pointerleave", settle);
          document.removeEventListener("visibilitychange", refresh);
          reduce.removeEventListener("change", refresh);
          canvas.removeEventListener("webglcontextlost", markLost);
          canvas.removeEventListener("webglcontextrestored", markReady);
          group.traverse((child) => {
            if (child instanceof three.Mesh || child instanceof three.Line) child.geometry.dispose();
          });
          materials.forEach((material) => material.dispose());
          renderer.dispose();
          renderer.forceContextLoss();
          canvas.remove();
          element.removeAttribute("data-rendered");
        };
      } catch {
        // The baked model stays visible without WebGL.
      }
    }

    return () => {
      cancelled = true;
      preload.disconnect();
      cleanup?.();
    };
  }, [kind, scores]);

  return (
    <div ref={frame} className="story-art" aria-hidden="true">
      <motion.div className="story-parallax" style={shift}>
        <div className={`story-sculpture story-sculpture--${kind}`} ref={host} />
      </motion.div>
    </div>
  );
}

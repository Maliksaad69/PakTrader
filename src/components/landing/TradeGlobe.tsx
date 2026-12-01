"use client";

import { useEffect, useRef } from "react";

const destinations = [
  [53.55, 9.99],
  [51.92, 4.48],
  [25.2, 55.27],
  [1.29, 103.85],
  [35.44, 139.64],
];

export function TradeGlobe() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let teardown: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import("three"), import("./coastlines.json")]).then(([three, coastlines]) => {
      if (cancelled) return;
      let renderer;
      try {
        renderer = new three.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return;
      }

      const scene = new three.Scene();
      const camera = new three.OrthographicCamera(-2, 2, 2, -2, 0.1, 20);
      camera.position.z = 5;
      const globe = new three.Group();
      scene.add(globe);

      const radius = 1.35;
      const point = (latitude: number, longitude: number, scale = radius) => {
        const lat = latitude * Math.PI / 180;
        const lon = (longitude - 67) * Math.PI / 180;
        return new three.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)).multiplyScalar(scale);
      };

      const surface = new three.Mesh(
        new three.SphereGeometry(radius, 72, 48),
        new three.ShaderMaterial({
          vertexShader: `
            varying vec3 vNormal;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            varying vec3 vNormal;
            void main() {
              vec3 n = normalize(vNormal);
              float edge = pow(1.0 - max(n.z, 0.0), 2.5);
              float light = max(dot(n, normalize(vec3(-0.4, 0.9, 0.8))), 0.0);
              vec3 color = mix(vec3(0.014, 0.055, 0.049), vec3(0.035, 0.19, 0.145), light);
              color += edge * vec3(0.07, 0.23, 0.13);
              gl_FragColor = vec4(color, 1.0);
            }
          `,
        }),
      );
      globe.add(surface);

      const segments = (paths: Array<Array<InstanceType<typeof three.Vector3>>>, material: InstanceType<typeof three.LineBasicMaterial>) => {
        const vertices = paths.flatMap((path) => path.slice(1).flatMap((end, index) => [path[index], end]));
        globe.add(new three.LineSegments(new three.BufferGeometry().setFromPoints(vertices), material));
      };
      const gridMaterial = new three.LineBasicMaterial({ color: "#58aa8b", transparent: true, opacity: 0.26 });
      const parallels = Array.from({ length: 11 }, (_, index) =>
        Array.from({ length: 97 }, (_, i) => point(index * 15 - 75, i * 3.75, radius + 0.004)));
      const meridians = Array.from({ length: 24 }, (_, index) =>
        Array.from({ length: 49 }, (_, i) => point(i * 3.75 - 90, index * 15, radius + 0.004)));
      segments([...parallels, ...meridians], gridMaterial);

      // Public-domain Natural Earth 1:110m coastline, rounded for this scale.
      const coastMaterial = new three.LineBasicMaterial({ color: "#81d8ac", transparent: true, opacity: 0.72 });
      segments(coastlines.default.map((path) =>
        path.map(([lon, lat]) => point(lat, lon, radius + 0.008))), coastMaterial);

      const origin = point(24.86, 67.01, 1);
      const nodeGeometry = new three.SphereGeometry(0.022, 12, 8);
      const nodeMaterial = new three.MeshBasicMaterial({ color: "#dcffc0" });
      const routeMaterial = new three.LineBasicMaterial({ color: "#a1f8ad", transparent: true, opacity: 0.86 });
      const pulses = destinations.map(([lat, lon]) => {
        const target = point(lat, lon, 1);
        // The outward lift keeps the synthetic routes above the sphere.
        const sample = (t: number) => origin.clone().lerp(target, t).normalize()
          .multiplyScalar(radius + 0.025 + Math.sin(t * Math.PI) * (0.16 + origin.distanceTo(target) * 0.28));
        const route = Array.from({ length: 65 }, (_, i) => sample(i / 64));
        globe.add(new three.Line(new three.BufferGeometry().setFromPoints(route), routeMaterial));
        const pin = new three.Mesh(nodeGeometry, nodeMaterial);
        pin.position.copy(sample(1));
        globe.add(pin);
        const pulse = new three.Mesh(nodeGeometry, nodeMaterial);
        globe.add(pulse);
        return { sample, pulse };
      });
      const originPin = new three.Mesh(nodeGeometry, nodeMaterial);
      originPin.position.copy(origin).multiplyScalar(radius + 0.025);
      originPin.scale.setScalar(1.6);
      globe.add(originPin);
      globe.rotation.set(0.17, 0.05, -0.12);

      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      element.append(canvas);
      let frame = 0;
      let visible = true;
      let lost = false;
      let aimX = 0;
      let aimY = 0;
      let animateUntil = performance.now() + 4200;

      const render = (time: number) => {
        if (lost) return;
        const still = reducedMotion.matches;
        globe.rotation.y += ((still ? 0.05 : 0.05 + aimX * 0.23) - globe.rotation.y) * 0.065;
        globe.rotation.x += ((still ? 0.17 : 0.17 + aimY * 0.16) - globe.rotation.x) * 0.065;
        pulses.forEach(({ sample, pulse }, index) => pulse.position.copy(sample(still ? 0.5 : (time * 0.00022 + index * 0.22) % 1)));
        renderer.render(scene, camera);
      };
      const tick = (time: number) => {
        frame = 0;
        render(time);
        if (visible && !document.hidden && !reducedMotion.matches && !lost && time < animateUntil) frame = requestAnimationFrame(tick);
      };
      const refresh = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        if (visible && !document.hidden && !lost) tick(performance.now());
      };
      const fit = () => {
        const { width, height } = element.getBoundingClientRect();
        if (!width || !height) return;
        const vertical = 1.7 * Math.max(1, height / width);
        camera.left = -vertical * width / height;
        camera.right = -camera.left;
        camera.top = vertical;
        camera.bottom = -vertical;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setSize(width, height, false);
        render(performance.now());
      };
      const pointer = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        aimX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        aimY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
        animateUntil = performance.now() + 850;
        if (!frame && !reducedMotion.matches) refresh();
      };
      const resetPointer = () => {
        aimX = 0;
        aimY = 0;
        animateUntil = performance.now() + 850;
        if (!frame && !reducedMotion.matches) refresh();
      };
      const onLoss = (event: Event) => {
        event.preventDefault();
        lost = true;
        element.removeAttribute("data-rendered");
        refresh();
      };
      const onRestore = () => {
        lost = false;
        fit();
        element.dataset.rendered = "true";
        refresh();
      };
      const resize = new ResizeObserver(fit);
      resize.observe(element);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      });
      observer.observe(element);
      element.addEventListener("pointermove", pointer);
      element.addEventListener("pointerleave", resetPointer);
      document.addEventListener("visibilitychange", refresh);
      reducedMotion.addEventListener("change", refresh);
      canvas.addEventListener("webglcontextlost", onLoss);
      canvas.addEventListener("webglcontextrestored", onRestore);
      fit();
      element.dataset.rendered = "true";
      refresh();

      teardown = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        observer.disconnect();
        element.removeEventListener("pointermove", pointer);
        element.removeEventListener("pointerleave", resetPointer);
        document.removeEventListener("visibilitychange", refresh);
        reducedMotion.removeEventListener("change", refresh);
        canvas.removeEventListener("webglcontextlost", onLoss);
        canvas.removeEventListener("webglcontextrestored", onRestore);
        const geometries = new Set<import("three").BufferGeometry>();
        globe.traverse((object) => {
          if (object instanceof three.Mesh || object instanceof three.Line) geometries.add(object.geometry);
        });
        geometries.forEach((geometry) => geometry.dispose());
        [surface.material, gridMaterial, coastMaterial, nodeMaterial, routeMaterial].forEach((material) => material.dispose());
        renderer.dispose();
        canvas.remove();
        element.removeAttribute("data-rendered");
      };
    }).catch(() => {
      // The CSS illustration remains available when the optional scene cannot load.
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  return (
    <figure ref={host} className="trade-globe">
      <div className="trade-globe-fallback" aria-hidden="true" />
      <figcaption>Karachi · Illustrative trade routes</figcaption>
    </figure>
  );
}

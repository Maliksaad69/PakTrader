import * as Three from "three";

export type StoryScene = "market" | "buyer" | "research" | "report";

export function buildStoryModel(kind: StoryScene, scores: number[]) {
  const group = new Three.Group();
  const animated = new Three.Group();
  group.add(animated);

  const mint = new Three.MeshStandardMaterial({ color: "#8ddf9f", roughness: 0.34, metalness: 0.28 });
  const lime = new Three.MeshStandardMaterial({ color: "#e3ffa4", roughness: 0.32, emissive: "#7bdd68", emissiveIntensity: 0.19 });
  const deep = new Three.MeshStandardMaterial({ color: "#1f6653", roughness: 0.42, metalness: 0.43 });
  const base = new Three.MeshStandardMaterial({ color: "#153a32", roughness: 0.55, metalness: 0.22 });
  const ivory = new Three.MeshStandardMaterial({ color: "#d9e7c1", roughness: 0.62 });
  const ink = new Three.MeshStandardMaterial({ color: "#355e50", roughness: 0.7 });
  const line = new Three.LineBasicMaterial({ color: "#a1efa7", transparent: true, opacity: 0.45 });

  function solid(geometry: Three.BufferGeometry, material: Three.Material, x: number, y: number, z: number, parent = animated) {
    const mesh = new Three.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function box(w: number, h: number, d: number, material: Three.Material, x: number, y: number, z: number, parent = animated) {
    return solid(new Three.BoxGeometry(w, h, d), material, x, y, z, parent);
  }

  function segment(points: [number, number, number][], parent = animated) {
    parent.add(new Three.Line(
      new Three.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new Three.Vector3(x, y, z))),
      line,
    ));
  }

  const ring = (radius: number, y: number) => {
    const mesh = solid(new Three.TorusGeometry(radius, 0.014, 8, 72), mint, 0, y, 0, group);
    mesh.rotation.x = Math.PI / 2;
  };

  const tracks: ((progress: number) => void)[] = [];
  const ease = (progress: number, delay = 0) => {
    const t = Math.max(0, Math.min(1, (progress - delay) / (1 - delay)));
    return 1 - (1 - t) ** 3;
  };

  switch (kind) {
    case "market": {
      box(3.55, 0.2, 2.15, base, 0, -1.03, 0, group);
      for (let i = 0; i < 5; i += 1) {
        segment([[-1.67, -0.92, i * 0.46 - 0.92], [1.67, -0.92, i * 0.46 - 0.92]], group);
      }
      const linePoints: [number, number, number][] = [];
      scores.forEach((score, i) => {
        const x = (i - (scores.length - 1) / 2) * 1.02;
        const height = score / 100 * 2.42;
        const stack = new Three.Group();
        stack.position.set(x, -0.9, 0);
        animated.add(stack);
        box(0.62, height, 0.85, i === 0 ? mint : deep, 0, height / 2, 0, stack);
        box(0.62, 0.055, 0.85, lime, 0, height + 0.02, 0, stack);
        linePoints.push([x, height - 0.61, 0]);
        solid(new Three.SphereGeometry(0.045, 12, 8), lime, 0, height + 0.29, 0, stack);
        tracks.push((progress) => { stack.scale.y = 0.35 + 0.65 * ease(progress, i * 0.095); });
      });
      const trend = new Three.Group();
      animated.add(trend);
      segment(linePoints, trend);
      tracks.push((progress) => { trend.visible = progress > 0.73; });
      break;
    }
    case "buyer": {
      box(3.5, 0.17, 2.35, base, 0, -0.97, 0, group);
      const containers = [
        { x: -0.81, y: -0.47, z: 0.05, material: deep },
        { x: 0.81, y: -0.47, z: 0.05, material: mint },
        { x: 0.18, y: 0.34, z: -0.15, material: deep },
      ];
      for (const [index, { x, y, z, material }] of containers.entries()) {
        const cargo = new Three.Group();
        animated.add(cargo);
        box(1.42, 0.79, 1.75, material, 0, 0, 0, cargo);
        for (let i = 0; i < 9; i += 1) {
          box(0.038, 0.7, 0.04, material === mint ? deep : base, i * 0.14 - 0.56, 0, 0.88, cargo);
          box(0.035, 0.7, 0.045, material === mint ? deep : base, 0.71, 0, i * 0.18 - 0.72, cargo);
        }
        tracks.push((progress) => {
          const travel = 1 - ease(progress, index * 0.12);
          cargo.position.set(x + travel * (index === 0 ? -0.37 : 0.4), y + travel * 0.55, z + travel * 0.25);
        });
      }
      const frame = new Three.LineSegments(new Three.EdgesGeometry(new Three.BoxGeometry(1.63, 1, 2)), line);
      frame.position.set(0.81, -0.47, 0.05);
      animated.add(frame);
      const pin = solid(new Three.SphereGeometry(0.08, 12, 10), lime, 1.55, 0.03, 0.99);
      tracks.push((progress) => {
        frame.visible = progress > 0.65;
        pin.scale.setScalar(ease(progress, 0.58));
      });
      break;
    }
    case "research": {
      ring(1.67, -0.95);
      ring(1.31, -0.95);
      const nodes: [number, number, number][] = [[-1.32, -0.25, -0.32], [-0.48, 0.94, -0.54], [0.98, 0.88, -0.38], [1.32, -0.25, 0.24], [-0.73, -0.46, 0.99]];
      const core = solid(new Three.IcosahedronGeometry(0.62, 0), mint, 0, 0.25, 0.05);
      tracks.push((progress) => { core.rotation.set(0.8 * (1 - ease(progress)), 0, 0.34); });
      for (const [i, node] of nodes.entries()) {
        const branch = new Three.Group();
        branch.position.set(0, 0.25, 0.05);
        animated.add(branch);
        const [x, y, z] = node;
        const offset: [number, number, number] = [x, y - 0.25, z - 0.05];
        segment([[0, 0, 0], offset], branch);
        solid(new Three.OctahedronGeometry(i % 2 === 0 ? 0.24 : 0.17), i % 2 === 0 ? lime : deep, ...offset, branch);
        tracks.push((progress) => { branch.scale.setScalar(0.2 + 0.8 * ease(progress, i * 0.08)); });
      }
      break;
    }
    case "report": {
      box(3.15, 0.16, 2.62, base, 0, -0.95, 0, group);
      for (let i = 0; i < 3; i += 1) {
        const sheet = new Three.Group();
        animated.add(sheet);
        tracks.push((progress) => {
          const spread = ease(progress, i * 0.1);
          sheet.position.set((i - 1) * 0.16 * spread, -0.66 + i * (0.1 + 0.27 * spread), (1 - i) * 0.12 * spread);
          sheet.rotation.y = (i - 1) * 0.12 * spread;
        });
        box(2.03, 0.085, 2.48, i === 2 ? ivory : i === 1 ? mint : deep, 0, 0, 0, sheet);
        if (i !== 2) continue;
        box(1.34, 0.014, 0.14, ink, -0.12, 0.052, -0.83, sheet);
        box(0.86, 0.014, 0.07, ink, -0.36, 0.052, -0.58, sheet);
        for (let column = 0; column < 4; column += 1) {
          const length = 0.25 + column * 0.12;
          box(0.21, 0.018, length, column === 3 ? deep : mint, column * 0.28 - 0.68, 0.053, 0.18 - length / 2, sheet);
        }
        for (let row = 0; row < 3; row += 1) {
          box(1.38 - row * 0.16, 0.014, 0.055, ink, -row * 0.08, 0.052, 0.49 + row * 0.2, sheet);
        }
      }
      break;
    }
  }

  return {
    group,
    pose: (progress: number) => tracks.forEach((track) => track(progress)),
    materials: [mint, lime, deep, base, ivory, ink, line],
  };
}

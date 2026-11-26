
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Cpu, MessageSquare, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type OfficerPose =
  "reading" | "magnifying" | "pointing" | "thinking" | "searching" | "success";

type Officer3DViewerProps = {
  className?: string;
  isSearchingExternal?: boolean;
  onOpenChat?: () => void;
};

export function Officer3DViewer({
  className,
  isSearchingExternal = false,
  onOpenChat,
}: Officer3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [currentPose, setCurrentPose] = useState<OfficerPose>("reading");
  const [speechText, setSpeechText] = useState(
    "AI Inspection Bot active: Cross-referencing 30-year deed registry...",
  );
  const [isInteractive, setIsInteractive] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasWebGLError, setHasWebGLError] = useState(false);

  const poseRef = useRef<OfficerPose>("reading");
  const mouseTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    poseRef.current = currentPose;
  }, [currentPose]);

  // React to external search events from PropertySearch component
  useEffect(() => {
    if (isSearchingExternal) {
      setCurrentPose("searching");
      setSpeechText("Live multi-registry scan engaged: Querying 27 state portals & e-Courts...");
    } else if (poseRef.current === "searching") {
      setCurrentPose("success");
      setSpeechText("Audit complete: Title chain validated with zero active caveats.");
      const timer = setTimeout(() => {
        setCurrentPose("reading");
        setSpeechText("AI Inspection Bot active: Cross-referencing 30-year deed registry...");
      }, 4500);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isSearchingExternal]);

  // Listen to custom search hover events dispatched from PropertySearch input
  useEffect(() => {
    const handleSearchHover = (e: Event) => {
      const ev = e as CustomEvent<{ hovering: boolean }>;
      if (poseRef.current !== "searching") {
        if (ev.detail.hovering) {
          setCurrentPose("pointing");
          setSpeechText("Radar locked: Enter any project, society name, or RERA ID to verify.");
        } else {
          setCurrentPose("reading");
          setSpeechText("AI Inspection Bot active: Cross-referencing 30-year deed registry...");
        }
      }
    };

    window.addEventListener("bhv:search-hover", handleSearchHover);
    return () => window.removeEventListener("bhv:search-hover", handleSearchHover);
  }, []);

  // Autonomous gesture cycle when idle
  useEffect(() => {
    if (!isInteractive || isSearchingExternal || isHovered) return undefined;

    const poses: Array<{ pose: OfficerPose; speech: string }> = [
      {
        pose: "reading",
        speech: "Auditing SRO conveyance deed succession & revenue RTC extracts...",
      },
      {
        pose: "magnifying",
        speech:
          "Optical Lidar engaged: Inspecting cadastral boundaries & perimeter setback coordinates...",
      },
      {
        pose: "thinking",
        speech: "Reconciling CERSAI bank lien registries & High Court dockets...",
      },
      { pose: "pointing", speech: "Autonomous sensor ready: Search any property above to begin." },
      {
        pose: "reading",
        speech: "Checking SRO Form-15 Encumbrance Certificates (Nil Liens confirmed)...",
      },
      {
        pose: "success",
        speech: "30-Year continuity verified: Zero coparcener stays or court caveats.",
      },
    ];

    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % poses.length;
      const next = poses[index];
      if (next) {
        setCurrentPose(next.pose);
        setSpeechText(next.speech);
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [isInteractive, isSearchingExternal, isHovered]);

  // Three.js 3D AI Robot Officer Initialization
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const width = container.clientWidth || 300;
    const viewport = canvas.parentElement;
    const height = Math.max(viewport?.clientHeight ?? 300, 260);

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 30);
    camera.position.set(0, -0.12, 6.15);
    camera.lookAt(0, -0.22, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
    } catch {
      setHasWebGLError(true);
      return undefined;
    }

    // 2. High-Tech Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xf5faf7, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 2.4);
    keyLight.position.set(2.0, 3.0, 2.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdaf0e8, 1.2);
    fillLight.position.set(-2.2, 1.8, 1.8);
    scene.add(fillLight);

    // Forest-green holographic rim light
    const rimLight = new THREE.DirectionalLight(0x2d6a4f, 3.2);
    rimLight.position.set(0, 2.8, -2.5);
    scene.add(rimLight);

    // Subtle emerald anti-gravity floor glow
    const floorGlow = new THREE.PointLight(0x52b788, 1.4, 4);
    floorGlow.position.set(0, -1.2, 0.8);
    scene.add(floorGlow);

    // Ground Shadow Plane
    const shadowGeo = new THREE.PlaneGeometry(3.2, 3.2);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.15 });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.84;
    shadowMesh.receiveShadow = true;
    scene.add(shadowMesh);

    // 3. PBR Premium Materials for Alok-Bot
    const ceramicShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xfaf7f2, // High-gloss ivory ceramic
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    const officerGreenMat = new THREE.MeshPhysicalMaterial({
      color: 0x24422f, // Bhoomi Verify Forest Green
      roughness: 0.28,
      metalness: 0.15,
      clearcoat: 0.6,
    });

    const goldMetallicMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Champagne gold trim
      roughness: 0.22,
      metalness: 0.9,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x1f2622, // Dark titanium mechanical joints
      roughness: 0.35,
      metalness: 0.8,
    });

    const glassVisorMat = new THREE.MeshPhysicalMaterial({
      color: 0x06110a,
      roughness: 0.1,
      transmission: 0.15,
      opacity: 0.95,
      transparent: true,
      clearcoat: 1.0,
    });

    const opticalLensMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.94,
      roughness: 0.05,
      ior: 1.52,
      transparent: true,
    });

    // 4. Dynamic Visor Canvas: Animated Expressive LED Eyes
    const vCanvas = document.createElement("canvas");
    vCanvas.width = 512;
    vCanvas.height = 256;
    const vCtx = vCanvas.getContext("2d")!;

    const visorTexture = new THREE.CanvasTexture(vCanvas);
    visorTexture.colorSpace = THREE.SRGBColorSpace;
    visorTexture.generateMipmaps = false;
    visorTexture.minFilter = THREE.LinearFilter;

    const ledVisorMat = new THREE.MeshStandardMaterial({
      map: visorTexture,
      emissive: 0x80ed99,
      emissiveMap: visorTexture,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      transparent: true,
    });

    const updateVisorEyes = (time: number, pose: OfficerPose) => {
      vCtx.clearRect(0, 0, 512, 256);
      vCtx.fillStyle = "rgba(6, 17, 10, 0.95)";
      vCtx.fillRect(0, 0, 512, 256);
      vCtx.strokeStyle = "rgba(45, 106, 79, 0.25)";
      vCtx.lineWidth = 1;
      for (let y = 16; y < 256; y += 24) {
        vCtx.beginPath();
        vCtx.moveTo(0, y);
        vCtx.lineTo(512, y);
        vCtx.stroke();
      }

      const blink = Math.sin(time * 2.8) + Math.sin(time * 1.93 + 0.8) * 0.35;
      const isBlinking = blink > 1.22;
      const eyeHeight = isBlinking ? 4 : pose === "success" ? 29 : 42;
      const eyeWidth = 68;
      const eyeRadius = 19;
      const glowColor = pose === "searching" ? "#00f0ff" : "#52b788";
      vCtx.shadowColor = glowColor;
      vCtx.shadowBlur = 18;
      vCtx.fillStyle = glowColor;

      const lookX = Math.sin(time * 0.7) * 9 + mouseTargetRef.current.x * 18;
      const lookY = Math.sin(time * 1.1) * 4 - mouseTargetRef.current.y * 8;
      const saccade = pose === "reading" ? Math.sin(time * 3.5) * 12 : lookX;
      const eyeY = 128 + lookY;
      const drawEye = (x: number) => {
        vCtx.beginPath();
        vCtx.roundRect(x - eyeWidth / 2, eyeY - eyeHeight / 2, eyeWidth, eyeHeight, eyeRadius);
        vCtx.fill();
        if (!isBlinking && eyeHeight > 16) {
          vCtx.fillStyle = "#ffffff";
          vCtx.beginPath();
          vCtx.arc(x + saccade * 0.4, eyeY, 7, 0, Math.PI * 2);
          vCtx.fill();
          vCtx.fillStyle = glowColor;
        }
      };
      drawEye(180 + saccade);
      drawEye(332 + saccade);
      vCtx.shadowBlur = 0;
      vCtx.fillStyle = "rgba(128, 237, 153, 0.75)";
      vCtx.font = "bold 13px monospace";
      vCtx.fillText("BV-AI // SRO-3.0", 32, 40);
      vCtx.fillText(pose.toUpperCase(), 370, 40);
      visorTexture.needsUpdate = true;
    };

    // 5. Dynamic Tablet Canvas Texture: Live Property Cadastre Records
    const tCanvas = document.createElement("canvas");
    tCanvas.width = 768;
    tCanvas.height = 512;
    const tCtx = tCanvas.getContext("2d")!;

    const tabletTexture = new THREE.CanvasTexture(tCanvas);
    tabletTexture.colorSpace = THREE.SRGBColorSpace;
    tabletTexture.generateMipmaps = false;
    tabletTexture.minFilter = THREE.LinearFilter;

    const tabletScreenMat = new THREE.MeshStandardMaterial({
      map: tabletTexture,
      emissive: 0xffffff,
      emissiveMap: tabletTexture,
      emissiveIntensity: 0.52,
      roughness: 0.22,
    });

    const updateTabletCanvas = (time: number, pose: OfficerPose) => {
      // Cream parchment ledger with modern UI
      tCtx.fillStyle = "#faf7f2";
      tCtx.fillRect(0, 0, 768, 512);

      // Forest green official header
      tCtx.fillStyle = "#2d4a36";
      tCtx.fillRect(0, 0, 768, 76);

      tCtx.fillStyle = "#ffffff";
      tCtx.font = "bold 24px monospace";
      tCtx.fillText("BHOOMI VERIFY · SRO CADASTRE 3.0", 32, 48);

      tCtx.fillStyle = "#80ed99";
      tCtx.font = "bold 18px monospace";
      tCtx.fillText("● 27 REGISTRIES CONNECTED", 480, 48);

      // Sub-bar
      tCtx.fillStyle = "#f0eae1";
      tCtx.fillRect(0, 76, 768, 44);
      tCtx.fillStyle = "#4a6354";
      tCtx.font = "bold 16px monospace";
      tCtx.fillText("LEGAL DEED AUDIT · SRO FORM-15 REGISTER", 32, 104);

      // Document title based on pose
      tCtx.fillStyle = "#1b2a20";
      tCtx.font = "bold 28px sans-serif";
      if (pose === "searching") {
        tCtx.fillText("SCANNING 27 STATE REGISTRIES & E-COURTS...", 32, 168);
      } else if (pose === "success") {
        tCtx.fillStyle = "#2d6a4f";
        tCtx.fillText("✓ TITLE CONTINUITY: 100% VALIDATED", 32, 168);
      } else if (pose === "magnifying") {
        tCtx.fillText("INSPECTING CADASTRAL BOUNDARY MAP (10X)", 32, 168);
      } else if (pose === "pointing") {
        tCtx.fillText("READY TO AUDIT: SEARCH ANY PROPERTY", 32, 168);
      } else if (pose === "thinking") {
        tCtx.fillText("AUDITING 2021 BANK LIEN & CERSAI CLEARANCE", 32, 168);
      } else {
        tCtx.fillText("REGISTERED CONVEYANCE DEED DOC 6712/2019", 32, 168);
      }

      // Key metadata
      tCtx.fillStyle = "#3d5245";
      tCtx.font = "20px monospace";
      tCtx.fillText("Survey: Sy 58/3 · Khasra 214/3 · Hobli Devanahalli", 32, 214);
      tCtx.fillText("Owner: R. K. Narayana (Bhoomi A-Khata Verified)", 32, 252);
      tCtx.fillText("Encumbrance: Form 15 Nil Encumbrance (1994-2024)", 32, 290);
      tCtx.fillText("e-Courts: CNR DLHC01-006289-2023 · Zero Lis Pendens", 32, 328);

      // Animated orange laser scanning sweep
      const laserY = 140 + (Math.sin(time * 3.2) + 1) * 0.5 * 230;
      const grad = tCtx.createLinearGradient(0, laserY - 14, 0, laserY + 14);
      grad.addColorStop(0, "rgba(200, 98, 52, 0)");
      grad.addColorStop(0.5, "rgba(200, 98, 52, 0.85)");
      grad.addColorStop(1, "rgba(200, 98, 52, 0)");
      tCtx.fillStyle = grad;
      tCtx.fillRect(24, laserY - 12, 720, 24);

      tCtx.strokeStyle = "#c86234";
      tCtx.lineWidth = 3;
      tCtx.beginPath();
      tCtx.moveTo(24, laserY);
      tCtx.lineTo(744, laserY);
      tCtx.stroke();

      // Official Stamp Seal
      tCtx.fillStyle = pose === "success" ? "#2d6a4f" : "#2d4a36";
      tCtx.strokeStyle = pose === "success" ? "#2d6a4f" : "#2d4a36";
      tCtx.lineWidth = 3;
      tCtx.strokeRect(32, 380, 360, 96);

      tCtx.font = "bold 20px monospace";
      tCtx.fillText(
        pose === "success" ? "✓ 30-YR TITLE VERIFIED" : "OFFICIAL SRO REGISTERED",
        50,
        420,
      );
      tCtx.font = "16px monospace";
      tCtx.fillText("Alok-Bot // AI Inspection Unit", 50, 452);

      tabletTexture.needsUpdate = true;
    };

    // 6. Build the 3D Robot Inspection Officer Model (Alok-Bot)
    const botRoot = new THREE.Group();
    scene.add(botRoot);

    // Main Floating Torso Group
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.05, 0);
    botRoot.add(torsoGroup);

    // Torso Core: Sleek capsule-styled ceramic chest
    const chestGeo = new THREE.CylinderGeometry(0.42, 0.32, 0.72, 32);
    chestGeo.scale(1.0, 1.0, 0.75);
    const chestMesh = new THREE.Mesh(chestGeo, ceramicShellMat);
    chestMesh.castShadow = true;
    chestMesh.receiveShadow = true;
    torsoGroup.add(chestMesh);

    // Forest-Green Officer Uniform Chest Plate
    const vestGeo = new THREE.CylinderGeometry(
      0.43,
      0.33,
      0.48,
      32,
      1,
      false,
      -Math.PI / 2.4,
      Math.PI / 1.2,
    );
    vestGeo.scale(1.0, 1.0, 0.78);
    const vestMesh = new THREE.Mesh(vestGeo, officerGreenMat);
    vestMesh.position.set(0, 0.08, 0);
    torsoGroup.add(vestMesh);

    // Officer ID Badge Plaque on Chest
    const badgeGroup = new THREE.Group();
    badgeGroup.position.set(0, 0.08, 0.28);
    torsoGroup.add(badgeGroup);

    const badgePlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.02), goldMetallicMat);
    badgeGroup.add(badgePlate);

    const badgeCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.12, 0.022),
      new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.32, metalness: 0.12 }),
    );
    badgeGroup.add(badgeCore);

    // Gold officer mark on the green identity plaque.
    const badgeMark = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.012, 0.006),
      new THREE.MeshStandardMaterial({ color: 0xe8c873, metalness: 0.55, roughness: 0.32 }),
    );
    badgeMark.position.set(0, -0.035, 0.015);
    badgeGroup.add(badgeMark);

    // Glowing Holographic Chest Lidar Node
    const lidarNode = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16),
      new THREE.MeshStandardMaterial({
        color: 0x52b788,
        emissive: 0x52b788,
        emissiveIntensity: 1.2,
      }),
    );
    lidarNode.rotation.x = Math.PI / 2;
    lidarNode.position.set(0, -0.15, 0.27);
    torsoGroup.add(lidarNode);

    // White uniform collar and a compact articulated waist connect the torso to the legs.
    const neckJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.12, 0.18, 24),
      titaniumMat,
    );
    neckJoint.position.set(0, 0.43, 0);
    torsoGroup.add(neckJoint);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 12, 32), ceramicShellMat);
    collar.position.set(0, 0.39, 0);
    torsoGroup.add(collar);

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.25, 0.34), officerGreenMat);
    pelvis.position.set(0, -0.48, 0);
    torsoGroup.add(pelvis);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.055, 0.36), goldMetallicMat);
    belt.position.set(0, -0.39, 0);
    torsoGroup.add(belt);

    // Complete paired legs: hip, thigh, knee, shin, ankle and boot are separate rig parts.
    const legRigs: Array<{ hip: THREE.Group; knee: THREE.Group; ankle: THREE.Group }> = [];
    for (const side of [-1, 1] as const) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.17, -0.55, 0);
      torsoGroup.add(hip);
      const hipBearing = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 16), titaniumMat);
      hip.add(hipBearing);
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.31, 5, 16), officerGreenMat);
      thigh.position.y = -0.27;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.53;
      hip.add(knee);
      const kneeBearing = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 16), titaniumMat);
      knee.add(kneeBearing);
      const kneecap = new THREE.Mesh(new THREE.SphereGeometry(0.092, 20, 16), ceramicShellMat);
      kneecap.scale.set(0.86, 0.9, 0.58);
      kneecap.position.z = 0.045;
      knee.add(kneecap);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.34, 5, 16), ceramicShellMat);
      shin.position.y = -0.29;
      knee.add(shin);

      const ankle = new THREE.Group();
      ankle.position.y = -0.57;
      knee.add(ankle);
      const ankleJoint = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.065, 0.11, 16),
        titaniumMat,
      );
      ankleJoint.rotation.z = Math.PI / 2;
      ankle.add(ankleJoint);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.13, 0.34), ceramicShellMat);
      boot.position.set(0, -0.1, 0.1);
      boot.castShadow = true;
      ankle.add(boot);
      const bootToe = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 14), ceramicShellMat);
      bootToe.scale.set(1, 0.65, 1.25);
      bootToe.position.set(0, -0.1, 0.21);
      ankle.add(bootToe);
      legRigs.push({ hip, knee, ankle });
    }

    // ── Head & Visor ──
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.52, 0);
    torsoGroup.add(headGroup);

    // Sleek Ceramic Head Dome
    const headGeo = new THREE.SphereGeometry(0.34, 32, 24);
    headGeo.scale(1.0, 1.08, 0.95);
    const headMesh = new THREE.Mesh(headGeo, ceramicShellMat);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Top Officer Radar Antenna Beacon (pulsing inspection light)
    const antennaStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.016, 0.16, 12),
      titaniumMat,
    );
    antennaStem.position.set(0, 0.42, 0);
    headGroup.add(antennaStem);
    const antennaBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0x52b788,
        emissive: 0x52b788,
        emissiveIntensity: 1.6,
      }),
    );
    antennaBeacon.position.set(0, 0.5, 0);
    headGroup.add(antennaBeacon);

    // High-Tech Curved Visor Display
    const visorGeo = new THREE.SphereGeometry(
      0.342,
      32,
      24,
      -Math.PI / 2.6,
      Math.PI / 1.3,
      Math.PI * 0.28,
      Math.PI * 0.44,
    );
    visorGeo.scale(1.01, 1.05, 0.98);
    const visorScreen = new THREE.Mesh(visorGeo, ledVisorMat);
    visorScreen.position.set(0, 0, 0.01);
    headGroup.add(visorScreen);
    const visorGlass = new THREE.Mesh(visorGeo, glassVisorMat);
    visorGlass.position.set(0, 0, 0.015);
    headGroup.add(visorGlass);

    // Spectacles-Inspired Titanium Frame over Visor (Honoring Officer Alok's Glasses!)
    const specFrameGroup = new THREE.Group();
    specFrameGroup.position.set(0, 0.04, 0.31);
    headGroup.add(specFrameGroup);

    const makeRim = (xOffset: number) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.01, 12, 28), goldMetallicMat);
      rim.position.set(xOffset, 0, 0);
      return rim;
    };
    specFrameGroup.add(makeRim(-0.14), makeRim(0.14));

    const specBridge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.1, 8),
      goldMetallicMat,
    );
    specBridge.rotation.z = Math.PI / 2;
    specFrameGroup.add(specBridge);

    // Acoustic Sensor Ear Nodes
    const makeEarPod = (side: -1 | 1) => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16), officerGreenMat);
      pod.rotation.z = Math.PI / 2;
      pod.position.set(side * 0.35, 0.02, -0.02);
      return pod;
    };
    headGroup.add(makeEarPod(-1), makeEarPod(1));

    // ── Robotic Manipulator Arms & Tools ──
    // Right Arm holding Cadastre Tablet
    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.44, 0.18, 0);
    torsoGroup.add(rightArmGroup);

    const rShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), titaniumMat);
    rightArmGroup.add(rShoulder);
    const rightShoulderShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 20, 16),
      ceramicShellMat,
    );
    rightShoulderShell.scale.set(1.15, 0.82, 0.95);
    rightShoulderShell.position.set(0.005, -0.01, 0.025);
    rightArmGroup.add(rightShoulderShell);

    const rArm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.28, 16), ceramicShellMat);
    rArm.position.set(0.04, -0.16, 0.08);
    rArm.rotation.x = 0.55;
    rArm.rotation.z = -0.3;
    rightArmGroup.add(rArm);

    const rightElbow = new THREE.Group();
    rightElbow.position.set(0.08, -0.28, 0.2);
    rightArmGroup.add(rightElbow);
    const rightElbowBearing = new THREE.Mesh(new THREE.SphereGeometry(0.06, 18, 16), titaniumMat);
    rightElbow.add(rightElbowBearing);
    const rightForearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.065, 0.16, 4, 16),
      ceramicShellMat,
    );
    rightForearm.position.set(0.02, -0.1, 0.04);
    rightForearm.rotation.set(0.35, 0, -0.14);
    rightElbow.add(rightForearm);

    const rightWrist = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), titaniumMat);
    rightWrist.position.set(0.04, -0.19, 0.13);
    rightElbow.add(rightWrist);

    // 3D Digital Cadastre Tablet held in Right Manipulator
    const tabletGroup = new THREE.Group();
    tabletGroup.position.set(0.02, 0.02, 0.14);
    tabletGroup.rotation.set(-0.35, -0.22, 0.08);
    rightElbow.add(tabletGroup);

    const tabletBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.62, 0.028),
      new THREE.MeshStandardMaterial({ color: 0x18241d, roughness: 0.28, metalness: 0.85 }),
    );
    tabletBezel.castShadow = true;
    tabletGroup.add(tabletBezel);

    const tabletTrim = new THREE.Mesh(new THREE.BoxGeometry(0.89, 0.012, 0.03), goldMetallicMat);
    tabletTrim.position.set(0, 0.31, 0);
    tabletGroup.add(tabletTrim);

    const tabletScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.58), tabletScreenMat);
    tabletScreen.position.set(0, 0, 0.016);
    tabletGroup.add(tabletScreen);

    const rightHand = new THREE.Group();
    rightHand.position.set(0.02, -0.13, 0.01);
    tabletGroup.add(rightHand);
    const handPalmMat = new THREE.MeshPhysicalMaterial({
      color: 0xe7e0d3,
      roughness: 0.34,
      metalness: 0.18,
    });
    const rightPalm = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.085, 0.045), handPalmMat);
    rightHand.add(rightPalm);
    const makeFinger = (
      parent: THREE.Group,
      x: number,
      y: number,
      z: number,
      length: number,
      angle = 0,
    ) => {
      const finger = new THREE.Group();
      finger.position.set(x, y, z);
      finger.rotation.z = angle;
      parent.add(finger);
      const proximal = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.018, length * 0.43, 3, 10),
        handPalmMat,
      );
      proximal.position.y = -length * 0.23;
      finger.add(proximal);
      const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), titaniumMat);
      knuckle.position.y = -length * 0.46;
      finger.add(knuckle);
      const distal = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.015, length * 0.26, 3, 10),
        handPalmMat,
      );
      distal.position.y = -length * 0.62;
      distal.rotation.z = -angle * 0.18;
      finger.add(distal);
    };
    [-0.075, -0.025, 0.025, 0.075].forEach((x, index) =>
      makeFinger(rightHand, x, -0.025, 0.008, index === 0 || index === 3 ? 0.11 : 0.125),
    );
    makeFinger(rightHand, 0.105, 0.015, 0.012, 0.12, -0.92);

    // Left Arm holding Optical Lidar Loupe (Magnifier)
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.44, 0.18, 0);
    torsoGroup.add(leftArmGroup);

    const lShoulder = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), titaniumMat);
    leftArmGroup.add(lShoulder);
    const leftShoulderShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 20, 16),
      ceramicShellMat,
    );
    leftShoulderShell.scale.set(1.15, 0.82, 0.95);
    leftShoulderShell.position.set(-0.005, -0.01, 0.025);
    leftArmGroup.add(leftShoulderShell);

    const lArm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.28, 16), ceramicShellMat);
    lArm.position.set(-0.04, -0.16, 0.08);
    lArm.rotation.x = 0.55;
    lArm.rotation.z = 0.3;
    leftArmGroup.add(lArm);

    const leftElbow = new THREE.Group();
    leftElbow.position.set(-0.08, -0.28, 0.2);
    leftArmGroup.add(leftElbow);
    const leftElbowBearing = new THREE.Mesh(new THREE.SphereGeometry(0.06, 18, 16), titaniumMat);
    leftElbow.add(leftElbowBearing);
    const leftForearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.065, 0.16, 4, 16),
      ceramicShellMat,
    );
    leftForearm.position.set(-0.02, -0.1, 0.04);
    leftForearm.rotation.set(0.35, 0, 0.14);
    leftElbow.add(leftForearm);

    const leftWrist = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), titaniumMat);
    leftWrist.position.set(-0.04, -0.19, 0.13);
    leftElbow.add(leftWrist);

    // 3D Optical Lidar Loupe
    const loupeGroup = new THREE.Group();
    loupeGroup.position.set(-0.04, 0.06, 0.18);
    leftElbow.add(loupeGroup);

    const loupeRim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 14, 28), goldMetallicMat);
    loupeRim.castShadow = true;
    loupeGroup.add(loupeRim);

    const loupeLens = new THREE.Mesh(new THREE.CircleGeometry(0.105, 24), opticalLensMat);
    loupeGroup.add(loupeLens);

    const loupeHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.22, 12),
      officerGreenMat,
    );
    loupeHandle.position.set(-0.12, -0.12, 0);
    loupeHandle.rotation.z = Math.PI / 4;
    loupeGroup.add(loupeHandle);

    const leftHand = new THREE.Group();
    leftHand.position.set(-0.1, -0.08, 0.01);
    loupeGroup.add(leftHand);
    const leftPalm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 0.06), handPalmMat);
    leftHand.add(leftPalm);
    [-0.045, -0.015, 0.015, 0.045].forEach((x, index) =>
      makeFinger(leftHand, x, -0.04, 0, index < 2 ? 0.08 : 0.09, 0.18),
    );
    makeFinger(leftHand, 0.075, 0.025, 0.015, 0.09, -0.88);

    // Crosshair Laser Reticle in Loupe
    const reticleMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.02, 0.025, 16),
      new THREE.MeshStandardMaterial({
        color: 0x52b788,
        emissive: 0x52b788,
        emissiveIntensity: 2.0,
      }),
    );
    reticleMesh.position.set(0, 0, 0.005);
    loupeGroup.add(reticleMesh);

    // 7. Smooth Animation Kinematics Loop
    let animationFrameId = 0;
    let isInView = true;
    const startTime = performance.now();

    const animate = () => {
      if (!isInView) {
        animationFrameId = 0;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) * 0.001;
      const pose = poseRef.current;

      // Update dynamic canvas textures
      updateVisorEyes(elapsedTime, pose);
      updateTabletCanvas(elapsedTime, pose);

      // Smooth floating anti-gravity hover bobbing
      const hoverY = Math.sin(elapsedTime * 1.5) * 0.012;
      torsoGroup.position.y = 0.05 + hoverY;

      // Mouse look-at tracking (subtle 3D perspective parallax)
      const mouseX = mouseTargetRef.current.x;
      const mouseY = mouseTargetRef.current.y;

      antennaBeacon.scale.setScalar(1.0 + Math.sin(elapsedTime * 6.0) * 0.12);

      let targetBotRotY = mouseX * 0.18;
      const targetBotRotX = -mouseY * 0.12;

      let targetHeadRotY = mouseX * 0.25;
      let targetHeadRotX = -mouseY * 0.16;

      let targetLoupeX = -0.04;
      let targetLoupeY = 0.06;
      let targetLoupeZ = 0.18;
      let targetLoupeScale = 0.95;
      let targetLeftArmZ = 0;
      let targetRightArmZ = 0;
      let targetLeftElbowX = 0;
      let targetRightElbowX = 0;
      let targetLeftElbowZ = 0;
      const targetRightElbowZ = 0;

      if (pose === "reading") {
        // Looking down toward tablet with gentle analytical nod
        const nod = Math.sin(elapsedTime * 1.6) * 0.03;
        targetHeadRotX = 0.22 + nod - mouseY * 0.05;
        targetHeadRotY = 0.12 + mouseX * 0.08;

        targetLoupeX = -0.05;
        targetLoupeY = 0.04;
        targetLoupeScale = 0.85;
        targetLeftElbowX = -0.08;
        targetRightElbowX = -0.12;
      } else if (pose === "magnifying") {
        // Glides optical loupe over tablet records
        targetHeadRotX = 0.26 - mouseY * 0.04;
        targetHeadRotY = 0.08;

        const glideX = Math.sin(elapsedTime * 2.2) * 0.035;
        const glideY = Math.cos(elapsedTime * 1.8) * 0.025 + 0.06;
        targetLoupeX = glideX;
        targetLoupeY = glideY;
        targetLoupeZ = 0.18;
        targetLoupeScale = 1.25;
        targetLeftArmZ = 0.12;
        targetRightArmZ = -0.04;
        targetLeftElbowX = -0.12;
        targetRightElbowX = -0.08;
      } else if (pose === "pointing") {
        // Welcoming guide posture: body and head turn toward search console (-0.3 rad)
        targetBotRotY = -0.32 + mouseX * 0.08;
        targetHeadRotY = -0.25 + mouseX * 0.12;
        targetHeadRotX = -0.05 - mouseY * 0.06;

        targetLoupeX = -0.07;
        targetLoupeY = 0.02;
        targetLoupeScale = 0.75;
        // Extend the tool hand toward the search console while keeping it attached to the arm.
        targetLeftArmZ = -0.42;
        targetRightArmZ = 0.1;
        targetLeftElbowX = -0.16;
      } else if (pose === "thinking") {
        targetHeadRotX = 0.12;
        targetHeadRotY = -0.18;
        targetLoupeScale = 0.85;
        targetLeftArmZ = 0.18;
        targetLeftElbowZ = -0.1;
      } else if (pose === "searching") {
        const rapid = Math.sin(elapsedTime * 5.0) * 0.03;
        targetHeadRotX = 0.18 + rapid;
        targetHeadRotY = 0.05 + Math.cos(elapsedTime * 3.0) * 0.08;
        targetLoupeX = Math.sin(elapsedTime * 4.0) * 0.025;
        targetLoupeY = 0.06;
        targetLoupeScale = 1.1;
        // Small, deliberate wrist motion reads as tapping through registry results.
        targetRightArmZ = Math.sin(elapsedTime * 5.0) * 0.055;
        targetLeftArmZ = 0.08;
        targetRightElbowX = -0.12 + Math.sin(elapsedTime * 5.0) * 0.08;
        targetLeftElbowX = -0.08;
      } else if (pose === "success") {
        targetHeadRotX = -0.08 - mouseY * 0.06;
        targetHeadRotY = mouseX * 0.15;
        targetLoupeScale = 0.95;
        targetLeftArmZ = -0.16;
        targetRightArmZ = -0.1 + Math.sin(elapsedTime * 3.2) * 0.035;
        targetLeftElbowX = -0.06;
        targetRightElbowX = -0.04;
      }

      // Smooth kinematic lerp
      const lerpSpeed = 0.065;
      botRoot.rotation.y = THREE.MathUtils.lerp(botRoot.rotation.y, targetBotRotY, lerpSpeed);
      botRoot.rotation.x = THREE.MathUtils.lerp(botRoot.rotation.x, targetBotRotX, lerpSpeed);

      headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, targetHeadRotY, lerpSpeed);
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, targetHeadRotX, lerpSpeed);
      leftArmGroup.rotation.z = THREE.MathUtils.lerp(
        leftArmGroup.rotation.z,
        targetLeftArmZ,
        lerpSpeed,
      );
      rightArmGroup.rotation.z = THREE.MathUtils.lerp(
        rightArmGroup.rotation.z,
        targetRightArmZ,
        lerpSpeed,
      );
      leftElbow.rotation.x = THREE.MathUtils.lerp(
        leftElbow.rotation.x,
        targetLeftElbowX,
        lerpSpeed,
      );
      rightElbow.rotation.x = THREE.MathUtils.lerp(
        rightElbow.rotation.x,
        targetRightElbowX,
        lerpSpeed,
      );
      leftElbow.rotation.z = THREE.MathUtils.lerp(
        leftElbow.rotation.z,
        targetLeftElbowZ,
        lerpSpeed,
      );
      rightElbow.rotation.z = THREE.MathUtils.lerp(
        rightElbow.rotation.z,
        targetRightElbowZ,
        lerpSpeed,
      );

      legRigs.forEach(({ hip, knee, ankle }, index) => {
        const side = index === 0 ? -1 : 1;
        const gesture =
          pose === "success"
            ? Math.sin(elapsedTime * 2.6) * 0.025
            : Math.sin(elapsedTime * 1.2) * 0.008;
        hip.rotation.x = THREE.MathUtils.lerp(hip.rotation.x, gesture * side, 0.035);
        knee.rotation.x = THREE.MathUtils.lerp(
          knee.rotation.x,
          pose === "thinking" ? -0.025 : 0,
          0.035,
        );
        ankle.rotation.x = THREE.MathUtils.lerp(ankle.rotation.x, -hip.rotation.x * 0.35, 0.035);
      });

      loupeGroup.position.x = THREE.MathUtils.lerp(loupeGroup.position.x, targetLoupeX, lerpSpeed);
      loupeGroup.position.y = THREE.MathUtils.lerp(loupeGroup.position.y, targetLoupeY, lerpSpeed);
      loupeGroup.position.z = THREE.MathUtils.lerp(loupeGroup.position.z, targetLoupeZ, lerpSpeed);
      loupeGroup.scale.setScalar(
        THREE.MathUtils.lerp(loupeGroup.scale.x, targetLoupeScale, lerpSpeed),
      );

      renderer.render(scene, camera);
    };

    animate();
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry?.isIntersecting ?? false;
        if (isInView && animationFrameId === 0) animate();
        if (!isInView && animationFrameId !== 0) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      },
      { rootMargin: "80px" },
    );
    visibilityObserver.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 300;
      const h = Math.max(canvas.parentElement?.clientHeight ?? 300, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    if (viewport) resizeObserver.observe(viewport);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseTargetRef.current = { x, y };
    };
    container.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);
      renderer.dispose();
      tabletTexture.dispose();
      visorTexture.dispose();
      const disposedMaterials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if (!disposedMaterials.has(material)) {
              disposedMaterials.add(material);
              material.dispose();
            }
          });
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseTargetRef.current = { x: 0, y: 0 };
      }}
      className={cn(
        "relative rounded-2xl border border-border/80 bg-paper/95 p-4 shadow-sm flex flex-col justify-between overflow-hidden select-none transition-all duration-300",
        className,
      )}
    >
      {/* ── TOP HEADER: AI Assistant Status ── */}
      <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-risk-low opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-risk-low" />
          </span>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground leading-none flex items-center gap-1.5">
              <span>Alok-Bot</span>
              <span className="rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-primary">
                AI DUE DILIGENCE
              </span>
            </h4>
            <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
              Cadastre 3.0 Inspection Sentinel
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onOpenChat) onOpenChat();
            else window.dispatchEvent(new CustomEvent("bhv:open-mascot"));
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-secondary/60 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
        >
          <MessageSquare className="size-3 text-primary" />
          <span>Chat</span>
        </button>
      </div>

      {/* ── CONTEXTUAL SPEECH BANNER: Clean & Unobstructed ── */}
      <div className="mt-2.5 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 text-xs">
        <div className="flex items-start gap-2">
          <Cpu className="size-3.5 text-primary shrink-0 mt-0.5 animate-pulse" />
          <p className="font-sans font-medium text-foreground leading-snug">{speechText}</p>
        </div>
      </div>

      {/* ── FULL-BODY 3D OFFICER VIEWPORT ── */}
      <div className="relative mt-2 flex-1 min-h-[300px] max-h-[340px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden rounded-xl bg-gradient-to-b from-secondary/30 via-transparent to-transparent">
        {!hasWebGLError ? (
          <canvas ref={canvasRef} className="size-full" />
        ) : (
          <div className="flex flex-col items-center gap-2 px-6 text-center text-muted-foreground">
            <Cpu className="size-7 text-primary" />
            <p className="text-xs font-medium">3D preview needs WebGL enabled</p>
          </div>
        )}
      </div>

      {/* ── MINIMALIST SAAS STATUS & ACTION STRIP ── */}
      <div className="mt-2 pt-2.5 border-t border-border/60 flex items-center justify-between gap-2">
        {/* Left: Active Verification Mode */}
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground truncate">
          <ShieldCheck className="size-3.5 text-primary shrink-0" />
          <span className="truncate">
            {currentPose === "reading" && "30-Yr Deed Trace"}
            {currentPose === "magnifying" && "Optical Lidar 10x"}
            {currentPose === "pointing" && "Console Guide Active"}
            {currentPose === "thinking" && "CERSAI Reconciliation"}
            {currentPose === "searching" && "Multi-Registry Scan"}
            {currentPose === "success" && "Title Validated"}
          </span>
        </div>

        {/* Right: Sleek Action Chips */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              setCurrentPose("reading");
              setSpeechText("Auditing SRO conveyance deed succession & revenue RTC extracts...");
            }}
            className={cn(
              "px-2 py-1 text-[10px] font-mono rounded-md border transition-colors cursor-pointer",
              currentPose === "reading"
                ? "bg-primary text-primary-foreground border-primary font-semibold"
                : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary",
            )}
            title="Inspect property records"
          >
            Audit
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentPose("magnifying");
              setSpeechText(
                "Optical Lidar engaged: Inspecting cadastral boundaries & perimeter setback coordinates...",
              );
            }}
            className={cn(
              "px-2 py-1 text-[10px] font-mono rounded-md border transition-colors cursor-pointer",
              currentPose === "magnifying"
                ? "bg-primary text-primary-foreground border-primary font-semibold"
                : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary",
            )}
            title="Magnify fine-print details"
          >
            Magnify
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentPose("pointing");
              setSpeechText("Radar locked: Enter any project, society name, or RERA ID to verify.");
            }}
            className={cn(
              "px-2 py-1 text-[10px] font-mono rounded-md border transition-colors cursor-pointer",
              currentPose === "pointing"
                ? "bg-primary text-primary-foreground border-primary font-semibold"
                : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary",
            )}
            title="Guide to search console"
          >
            Guide
          </button>
        </div>
      </div>
    </div>
  );
}

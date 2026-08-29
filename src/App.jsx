import { useEffect, useRef, useState } from "react";
import Capybara, { capyStage } from "./Capybara";
import AmbientHearts from "./AmbientHearts";
import FlowerPicker from "./FlowerPicker";
import ScratchHeart from "./ScratchHeart";
import { useHeartBursts } from "./Hearts";
import { SPOTIFY_URL } from "./config";
import "./App.css";

const STEPS = [
  { text: "do not press the button", fx: "idle", mark: "" },
  { text: "please. I said DON'T.", fx: "idle", mark: "!" },
  { text: "she pressed it again??", fx: "idle", mark: "?!", shout: 1 },
  { text: "congrats, you broke all 3 of us", fx: "idle", mark: "..." },
  { text: "NO PRESSING THE BUTTON", fx: "idle", mark: "!!", shout: 2 },
  { text: "how are you this chaotic", fx: "idle", mark: "!!" },
  { text: "the website is shaking now", fx: "shake", show: "*the whole website starts shaking*", mark: "💢" },
  { text: "ok that's enough, stop", fx: "idle", mark: "!?" },
  { text: "now look what you did", fx: "rain", show: "it starts raining... they're soaked", mark: "💧" },
  { text: "", fx: "dry", show: "*steam rises... back to normal*", mark: "💨" },
  { text: "why are you like this", fx: "idle", mark: "❓" },
  { text: "they start dancing anyway", fx: "dance", show: "*they start dancing anyway*", mark: "🎵" },
  { text: "Congratsss 🎉", fx: "final", mark: "🎉" },
];

const NAMES = ["capy", "his best friend", "and the little one"];

function App() {
  const [step, setStep] = useState(0);
  const [fx, setFx] = useState("idle");
  const [wet, setWet] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [pressTick, setPressTick] = useState(0);
  const [speaker, setSpeaker] = useState(0);
  const [dir, setDir] = useState(1);
  const [petted, setPetted] = useState(false);
  const timers = useRef([]);
  const lastPress = useRef(0);
  const prevSpeaker = useRef(0);
  const slotRef = useRef(null);
  const { addBurst: petBurst, Hearts: PetHearts } = useHeartBursts();

  useEffect(() => {
    const inv = setInterval(() => {
      if (Date.now() - lastPress.current > 3600) {
        setSpeaker((s) => (s + 1) % 3);
      }
    }, 4000);
    return () => {
      clearInterval(inv);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const handlePet = (e) => {
    const rect = slotRef.current?.getBoundingClientRect();
    if (rect) petBurst(e.clientX - rect.left, e.clientY - rect.top, 46);
    setPetted(true);
    later(() => setPetted(false), 700);
  };

  const jump = (target) => {
    prevSpeaker.current = speaker;
    setDir(target >= speaker ? 1 : target === 0 && speaker === 2 ? 1 : -1);
    setSpeaker(target);
  };

  const handlePress = () => {
    lastPress.current = Date.now();
    const nextStep = Math.min(step + 1, STEPS.length - 1);
    const next = STEPS[nextStep];
    setFx(next.fx);
    setStep(nextStep);
    setPressTick((t) => t + 1);
    setHopping(true);
    later(() => setHopping(false), 620);
    if (nextStep !== step) jump(nextStep % 3);

    if (next.fx === "rain") {
      later(() => setWet(true), 3000);
      later(() => setFx("wet"), 3300);
    } else if (next.fx === "dry") {
      later(() => setWet(false), 2600);
      later(() => setFx("idle"), 2800);
    } else if (next.fx === "shake") {
      later(() => setFx("idle"), 1400);
    } else if (next.fx === "final") {
      window.open(SPOTIFY_URL, "_blank", "noopener");
      later(() => {
        setStep(0);
        setFx("idle");
        setWet(false);
      }, 900);
    }
  };

  const current = STEPS[step];
  const stage = capyStage(wet, fx);

  return (
    <main className={`page ${fx === "shake" ? "page--shake" : ""}`}>
      <AmbientHearts />
      <p className="intro">
        Hello Cappy, welcome to a little corner of the internet, just for you!
        This is a prototype, this will be updated soon!
      </p>

      <div className="scene">
        <div className={`capy-wrap capy--${stage}`}>
          <div className="bubble-wrap">
            <div className={`bubble ${current.shout ? "bubble--shout" : ""}`}>
              {current.show ?? current.text}
            </div>
          </div>

          {stage === "rain" && <Rain />}

          <div
            className={`carousel-slot ${petted ? "is-petted-slot" : ""}`}
            ref={slotRef}
            onClick={handlePet}
          >
            <Capybara
              speaker={speaker}
              dir={dir}
              wet={wet}
              dancing={stage === "dance"}
              drying={stage === "drying"}
              hop={hopping}
            />
            <PetHearts className="pet-hearts" />
            {pressTick > 0 && current.mark && (
              <div key={pressTick} className="pop">
                {current.mark}
              </div>
            )}
          </div>

          <div className="nameplate">
            {NAMES[speaker]} <span className="nameplate-pet">(click to pet)</span>
          </div>
        </div>

        <div className="button-slot">
          <div className="button-ring">
            <button type="button" className="press-button" onClick={handlePress}>
              press me
            </button>
          </div>
        </div>
      </div>

      <p className="hint">
        {step === 0
          ? "…and you really should listen to them."
          : step >= STEPS.length - 1
            ? "they mean it. that was the end."
            : "they really, really mean it."}
      </p>

      <section className="extras">
        <h2 className="extras-title">a little corner of the internet, just for you ✨</h2>
        <div className="extras-row">
          <div className="extras-card">
            <h3>scratch the heart 💝</h3>
            <ScratchHeart />
          </div>
          <div className="extras-card">
            <h3>pick a flower 🌸</h3>
            <FlowerPicker />
          </div>
        </div>
      </section>
    </main>
  );
}

function Rain() {
  return (
    <div className="rain" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => (
        <span key={i} className="drop" style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i * 137) % 900}ms` }} />
      ))}
    </div>
  );
}

export default App;
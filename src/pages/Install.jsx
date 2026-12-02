import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import srThink from "../assets/emotes/srThink.png";
import { projects } from "../data/site";

const steps = [
  {
    title: "Get your 3DS ready",
    body: (
      <>
        You need a 3DS running custom firmware with <strong>Luma3DS</strong>. If you
        haven't set that up yet, follow the{" "}
        <a href="https://3ds.hacks.guide/" target="_blank" rel="noreferrer">
          3DS Hacks Guide
        </a>
        .
      </>
    ),
  },
  {
    title: "Install the Japanese game",
    body: (
      <>
        Install your own copy of the Japanese release. Some patches need the game's latest
        update as well; the project page says so if it does. We never share game files.
      </>
    ),
  },
  {
    title: "Copy the patch to your SD card",
    body: (
      <>
        Unzip the patch and copy its <code>luma</code> folder to the root of your SD card,
        merging it with the one already there. The files end up in{" "}
        <code>luma/titles/&lt;Title ID&gt;/</code>.
      </>
    ),
  },
  {
    title: "Turn on game patching",
    body: (
      <>
        Hold <kbd>SELECT</kbd> while you power on the 3DS to open the Luma3DS
        configuration. Tick <strong>Enable game patching</strong>, then press{" "}
        <kbd>START</kbd> to save and boot. You only have to do this once.
      </>
    ),
  },
  {
    title: "Play in English",
    body: (
      <>Start the game as usual. You'll see the StupidRobot logo on the boot screen.</>
    ),
  },
];

const faqs = [
  {
    q: "Does this change my installed game?",
    a: "No. Luma loads the English files from the SD card each time the game starts. Delete the game's folder inside luma/titles/ and it's back to Japanese.",
  },
  {
    q: "Will my save file still work?",
    a: "Yes. Saves aren't touched, so you can patch a game you've already started.",
  },
  {
    q: "What about DLC?",
    a: "DLC can't be patched this way. Where a game has DLC text, it will come as a separate download later.",
  },
  {
    q: "Can I use it on an emulator?",
    a: "Usually, yes. In Azahar, right-click the game, choose Open Mods Location, and copy in the contents of the patch's title ID folder. We test on real hardware, so report anything odd on Discord.",
  },
];

function Install() {
  return (
    <>
      <PageHeader
        label="How to install"
        title="Patching your game"
        intro="Every StupidRobot patch installs the same way, in about five minutes."
        emote={srThink}
      />

      <section className="section section--tight">
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="card step">
              <span className="step__num" aria-hidden="true">{i + 1}</span>
              <div>
                <h2 className="step__title">{s.title}</h2>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section--tight">
        <h2 className="section-title section-title--left">Title IDs</h2>
        <p className="section-intro section-intro--left">
          The folder name each patch uses inside <code>luma/titles/</code>.
        </p>
        <div className="card table-card">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Game</th>
                <th scope="col">Title ID</th>
                <th scope="col">Needs update</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.slug}>
                  <td><Link to={`/projects/${p.slug}`}>{p.title}</Link></td>
                  <td><code>{p.titleId}</code></td>
                  <td>{p.needsUpdate ?? "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section section--tight">
        <h2 className="section-title section-title--left">Questions</h2>
        <div className="faqs">
          {faqs.map((f) => (
            <details key={f.q} className="card faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default Install;

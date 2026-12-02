import PageHeader from "../components/PageHeader";
import DiscordButton from "../components/DiscordButton";
import srLove from "../assets/emotes/srLove.png";
import thankYou from "../assets/sticker_thank_you.png";
import { roles } from "../data/site";

const emotes = import.meta.glob("../assets/emotes/*.png", { eager: true, import: "default" });

function About() {
  return (
    <>
      <PageHeader
        label="About"
        title="Who's the robot?"
        intro="A small fan team bringing Japan-only 3DS games to English-speaking players."
        emote={srLove}
      />

      <section className="section section--tight">
        <div className="about">
          <div className="prose">
            <h2>What we do</h2>
            <p>
              Lots of great 3DS games never got an English release. StupidRobot Translations
              picks them up, translates every line from Japanese, redraws the menus and
              images, and fixes the game's fonts so English fits properly on screen.
            </p>
            <p>
              We build our own tools for each step: unpacking the game, pulling out text,
              repacking fonts and textures, and building patches that load through Luma3DS
              without modifying your game. Each patch is played through on real hardware
              before it's released.
            </p>
            <h2>What we don't do</h2>
            <p>
              We don't share games, ROMs or CIAs, and we never charge for anything. You
              need your own copy of each game to use a patch.
            </p>
          </div>
          <img className="about__sticker" src={thankYou} alt="" width="320" height="320" />
        </div>
      </section>

      <section className="section section--blue">
        <h2 className="section-title">The crew</h2>
        <p className="section-intro">
          Every patch passes through a lot of hands. Want one of these roles? Say hi on
          Discord.
        </p>
        <div className="roles">
          {roles.map((r) => (
            <article key={r.name} className="card role">
              <img src={r.icon} alt="" width="48" height="48" />
              <h3>{r.name}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <p className="section__more">
          <DiscordButton className="btn btn--light">Join the team</DiscordButton>
        </p>
      </section>

      <section className="section section--tight">
        <h2 className="section-title">Our emotes</h2>
        <p className="section-intro">Available on the Discord, obviously.</p>
        <ul className="emote-wall">
          {Object.entries(emotes).map(([path, src]) => {
            const name = path.split("/").pop().replace(".png", "");
            return (
              <li key={name} title={`:${name}:`}>
                <img src={src} alt={`:${name}:`} width="64" height="64" loading="lazy" />
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

export default About;

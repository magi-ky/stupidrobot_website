import PageHeader from "../components/PageHeader";
import UpdateCard from "../components/UpdateCard";
import srWIP from "../assets/emotes/srWIP.png";
import { sortedUpdates } from "../data/site";

function Updates() {
  return (
    <>
      <PageHeader
        label="Updates"
        title="Progress reports"
        intro="What changed in each project, newest first."
        emote={srWIP}
      />
      <section className="section section--tight">
        <div className="updates">
          {sortedUpdates().map((u) => (
            <UpdateCard key={`${u.project}-${u.date}`} update={u} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Updates;

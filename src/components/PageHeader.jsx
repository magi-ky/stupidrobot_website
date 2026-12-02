// The same header at the top of every inner page:
// small label, big title, short intro, optional emote.
function PageHeader({ label, title, intro, emote }) {
  return (
    <header className="page-header">
      <div className="page-header__inner">
        <div>
          <p className="page-header__label">{label}</p>
          <h1 className="page-header__title">{title}</h1>
          {intro && <p className="page-header__intro">{intro}</p>}
        </div>
        {emote && (
          <img className="page-header__emote" src={emote} alt="" width="128" height="128" />
        )}
      </div>
    </header>
  );
}

export default PageHeader;

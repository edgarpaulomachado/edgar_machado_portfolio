export default function Header() {
  return (
    <header className="relative flex justify-between items-center px-8 py-4">

      <div>
        <h2 className="text-base font-sans text-primary font-semibold">
          Edgar
        </h2>
        <h2 className="text-base font-sans text-primary font-semibold">
          Machado
        </h2>
      </div>

      <nav className="absolute left-1/2 -translate-x-1/2">
        <ul className="flex gap-4 font-sans text-sm text-primary font-semibold">
          <li><a href="about" id="about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#article">Articles</a></li>
          <li><a href="#contact">Contacts</a></li>
        </ul>
      </nav>

      <div className="absolute -top-8 -right-2 w-30.5 h-30.5 rounded-full border border-primary/20 flex flex-col items-center justify-center pt-5 font-sans text-sm font-semibold">
        <span className="text-primary underline underline-offset-4">En</span>
        <span className="text-muted-foreground">Pt</span>
      </div>

    </header>
  );
}
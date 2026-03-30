export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md text-white px-6 md:px-10 py-4 flex justify-between items-center z-50">
      <h1 className="text-xl font-bold text-blue-500">Humayan</h1>

      <ul className="hidden md:flex gap-6">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

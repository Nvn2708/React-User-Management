import viteLogo from "../assets/vite.svg";

function PrimaryNavigation() {
  return (
    <nav className="navbar bg-primary" data-bs-theme="dark">
      <div className="d-flex px-3">
        <a className="navbar-brand" href="#">
          <img
            src={viteLogo}
            className="vite"
            alt="Vite logo"
            width="30"
            height="24"
          />
        </a>
      </div>
    </nav>
  );
}

export default PrimaryNavigation;

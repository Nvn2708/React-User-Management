import viteLogo from "../assets/vite.svg";

function PrimaryNavigation() {
  return (
    <nav className="navbar bg-primary" data-bs-theme="dark">
      <div className="d-flex justify-content-between px-3 w-100">
        <div>
          <a href="#">
            <img
              src={viteLogo}
              className="vite"
              alt="Vite logo"
              width="30"
              height="24"
            />
          </a>
        </div>

        <div>
          <img
            src={viteLogo}
            className="vite"
            alt="Vite logo"
            width="30"
            height="24"
          />
        </div>
      </div>
    </nav>
  );
}

export default PrimaryNavigation;

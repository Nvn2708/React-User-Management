export interface ContextMenuItmes {
  name: string;
  action: () => void;
}

export const ContextMenu = ({
  contextMenuItems,
}: {
  contextMenuItems: ContextMenuItmes[];
}) => {
  return (
    <>
      <div className="dropdown">
        <i
          className="bi bi-three-dots-vertical text-black"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        ></i>

        <ul className="dropdown-menu">
          {contextMenuItems.map((i: ContextMenuItmes) => (
            <li key={i.name}>
              <a className="dropdown-item" onClick={i.action}>
                {i.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

import { useState } from "react";
import Button from "./Button";
import { ContextMenu, type ContextMenuItmes } from "./ContextMenu";

interface Item {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

const items: Item[] = [
  {
    id: 0,
    firstName: "Mark",
    lastName: "Otto",
    email: "mark@mail.com",
  },
  {
    id: 1,
    firstName: "Jacob",
    lastName: "Thornton",
    email: "Jacob@mail.com",
  },
  {
    id: 2,
    firstName: "John",
    lastName: "Doe",
    email: "John@mail.com",
  },
  {
    id: 3,
    firstName: "Aram",
    lastName: "Nap",
    email: "aram@mail.com",
  },
];

function Table() {
  const [selectedRecord, updateRecord] = useState<undefined | Item>(undefined);

  const actionItems: ContextMenuItmes[] = [
    {
      name: "Add",
      action: () => {
        console.log("Added");
      },
    },
    {
      name: "Remove",
      action: () => {
        console.log("Removed");
      },
    },
  ];

  function handleClick(record: Item) {
    updateRecord(record);
  }

  const listItem = items.map((item) => (
    <tr
      className="cursor-pointer"
      key={item.id}
      onClick={() => handleClick(item)}
    >
      <td>{item.id}</td>
      <td>{item.firstName}</td>
      <td>{item.lastName}</td>
      <td>{item.email}</td>
      <td className="d-flex">
        <Button
          name={"Edit"}
          type={"primary"}
          onClick={() => console.log("record modified")}
        />
        <Button
          name={"Remove"}
          type={"danger"}
          onClick={() => console.log("record removed")}
        />
      </td>
      <td>
        <ContextMenu contextMenuItems={actionItems} />
      </td>
    </tr>
  ));

  return (
    <>
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">First</th>
            <th scope="col">Last</th>
            <th scope="col">Email</th>
            <th scope="col">Action</th>
            <th scope="col">Action</th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={4}>No Records Found</td>
            </tr>
          ) : (
            listItem
          )}
        </tbody>
      </table>

      <div>
        {selectedRecord != null ? (
          <span className="text-danger">
            Selected User {selectedRecord?.firstName} {selectedRecord.lastName}
          </span>
        ) : (
          ""
        )}
      </div>
    </>
  );
}

export default Table;

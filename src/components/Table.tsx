export default Table;
const items = [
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

const listItem = items.map((item) => (
  <tr>
    <td>{item.id}</td>
    <td>{item.firstName}</td>
    <td>{item.lastName}</td>
    <td>{item.email}</td>
  </tr>
));

function Table() {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">First</th>
          <th scope="col">Last</th>
          <th scope="col">Email</th>
        </tr>
      </thead>

      {items.length === 0 && "No Records Found"}

      <tbody>{listItem}</tbody>
    </table>
  );
}

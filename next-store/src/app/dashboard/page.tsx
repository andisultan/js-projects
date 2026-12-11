export default function Dashboard() {
  return (
    <>
      <h1 className="text-2xl">Dashboard</h1>
      <hr className="text-gray-300 my-4" />
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <input type="checkbox" />
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

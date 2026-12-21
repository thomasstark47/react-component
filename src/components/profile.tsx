import { useParams } from 'react-router'

export default function Profile() {
  const { id, group } = useParams()

  if (!id) {
    return <div>Please specify ID...</div>
  }

  return (
    <div>
      <table>
        <tbody>
          <tr>
            <th>ID</th>
            <td>{id}</td>
          </tr>
          {group && (
            <tr>
              <th>Group</th>
              <td>{group}</td>
            </tr>
          )}
          <tr>
            <th>Name</th>
            <td>John</td>
          </tr>
          <tr>
            <th>Surname</th>
            <td>Doe</td>
          </tr>
          <tr>
            <th>Age</th>
            <td>30</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
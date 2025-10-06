import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
    const [users,setUsers] = useState([{
        Name:"Tumusifu Eric",Email:"tumusifueric032@gmail.com",Age:20

    }
    ])
  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
        <div className='w-50 bg-white rounded p-3'>
            <Link to={'/create'} className='btn btn-success'>Add +</Link>
            <table className='table'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => {
                        return(
                                 <tr key={user.Email}>
                        <td>{user.Name}</td>
                        <td>{user.Email}</td>
                        <td>{user.Age}</td>
                        <td>
                            <button className='btn btn-primary'>Edit</button>
                            <button className='btn btn-secondary'>Delete</button>
                            </td>
                     </tr>

                        )
                    
                    })}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Home
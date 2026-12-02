import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserProfile, updateUserName } from '../redux/userSlice'
import Account from '../components/Account'

function Profil() {
  const dispatch = useDispatch()
  const { token, user } = useSelector((state) => state.user)

  const [isEditing, setIsEditing] = useState(false)
  const [newUserName, setNewUserName] = useState('')

  useEffect(() => {
    if (token) {
      dispatch(fetchUserProfile())
    }
  }, [token, dispatch])

  const handleEdit = () => {
    setNewUserName(user.userName)
    setIsEditing(true)
  }

  const handleSave = (e) => {
    e.preventDefault()
    dispatch(updateUserName(newUserName))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <main className="main bg-dark">
      <div className="header">
        {isEditing ? (
          <form onSubmit={handleSave}>
            <h1>Edit user info</h1>
            <div className="edit-input">
              <label htmlFor="userName">User name:</label>
              <input
                id="userName"
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                required
              />
            </div>
            <div className="edit-input">
              <label htmlFor="firstName">First name:</label>
              <input id="firstName" type="text" value={user.firstName} disabled />
            </div>
            <div className="edit-input">
              <label htmlFor="lastName">Last name:</label>
              <input id="lastName" type="text" value={user.lastName} disabled />
            </div>
            <div className="edit-buttons">
              <button type="submit" className="edit-button">Save</button>
              <button type="button" className="edit-button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1>
              Welcome back
              <br />
              {user ? `${user.firstName} ${user.lastName}!` : 'Loading...'}
            </h1>
            <button className="edit-button" onClick={handleEdit} disabled={!user}>
              Edit Name
            </button>
          </>
        )}
      </div>

      <h2 className="sr-only">Accounts</h2>
      <Account title="Argent Bank Checking (x8349)" amount="$2,082.79" description="Available Balance" />
      <Account title="Argent Bank Savings (x6712)" amount="$10,928.42" description="Available Balance" />
      <Account title="Argent Bank Credit Card (x8349)" amount="$184.30" description="Current Balance" />
    </main>
  )
}

export default Profil
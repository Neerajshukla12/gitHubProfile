import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../App.css'

const Body = () => {
  const [profile, setProfile] = useState([])
  const [cntValue, setcntValue] = useState(1)

  const fetchProfiles = async (count) => {
    try {
        const randNumber=Math.floor(Math.random()*10000+1);
      const res = await axios.get(
        `https://api.github.com/users?since=${randNumber}&per_page=${count}`
      )
      setProfile(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  function handleChange(e) {
    setcntValue(e.target.value)
  }

  function handleSubmit(e) {
    e.preventDefault()
    fetchProfiles(cntValue)
  }

  useEffect(() => {
    fetchProfiles(cntValue)
  }, [])

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <label className="label">
          Enter Number of Profiles
        </label>

        <input
          type="number"
          value={cntValue}
          min="1"
          max="100"
          onChange={handleChange}
          className="input"
        />

        <button className="button" type="submit">
          Submit
        </button>
      </form>

      <div className="profile-grid">
        {profile.length === 0 ? (
          <h1>No Profile Available</h1>
        ) : (
          profile.map((user) => (
            <div className="card" key={user.id}>
              <img
                src={user.avatar_url}
                alt={user.login}
                className="avatar"
              />
              <h3>{user.login}</h3>
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                View On GitHub
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Body

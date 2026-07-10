function ProfileCard (props) {
  return (
    <div className="card">
        <img src={props.img} alt={props.name} />
      <h1>My name is {props.name}</h1>
      <h1>my age is {props.age}</h1>
      <h1>my skills are </h1>
      <ul>
        {Array.isArray(props.skill) 
          ? props.skill.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))
          : <li>{props.skill}</li>
        }
      </ul>
      <button onClick = { ()=> window.location.href="https://www.facebook.com"}>FOLLLOW</button>
       
       
       <h2>{props.isOnline ? 'online' : 'offline'}</h2>
    </div>
  )
}
export default ProfileCard;

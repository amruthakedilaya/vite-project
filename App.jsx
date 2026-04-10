import { useEffect, useState } from "react"

const Card = ({title}) => {
 
  const [hasLiked,setHasLiked] = useState(false);
  const [count,setCount] = useState(0);

  useEffect(() => {
    console.log(`${title} has been liked:${hasLiked}`);
  },[hasLiked]);

  useEffect(() => {
    console.log('CARD HAS BEEN RENDERED');
  },[]);
  return (
    <div className="card" onClick={()=> setCount(count+1)}>
      <h2>{title}<br/> {count || null}</h2>
      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "❤️" : "🤍"}
      </button>
    </div>
  )
}

const App = () => {
  return (
    <div className="card-container">
    
    <Card title="Star Wars"/>
    <Card title="Aavatar"/>
    <Card title ="The Lion King"/>

    </div>
  )
}

//rafce - react arrow function component export

export default App
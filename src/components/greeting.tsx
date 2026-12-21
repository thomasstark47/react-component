type GreetingsProps = {
  message: string
}

function Greetings({message}: GreetingsProps) {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>{message}</p>
    </div>
  )
}

export default Greetings
export default function Clima({clima}) {
    return (
        <div>
            <h2>{clima.name}</h2>
            <p> {clima.temperatura} °C </p>
            <p> {clima.description}</p>
            <img src={clima.icon} alt="" />
        </div>
    )
}
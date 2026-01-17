import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

export const Profile = () => {

    const { theId } = useParams()
    const { list, setList } = useState([
        { name: "Alexander", id: 10, phone: "1234123513", img: "https://img.freepik.com/foto-gratis/joven-hombre-barbudo-camisa-rayas_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" },
        { name: "Lucia", id: 15, phone: "1234123513", img: "https://cdn.pixabay.com/photo/2016/11/29/13/14/attractive-1869761_1280.jpg" },
        { name: "Carmen", id: 204, phone: "1234123513", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq5nDhrpKFdIrPmndNcZ9h31p58S4SVh2EJw&s" }

    ])
    const [user, setUser] = useState(null)

    useEffect(() => {
        if (theId) {
            console.log(theId)
            let findUser = list.find((e) => e.id === parseInt(theId))
        setUser(findUser)
        } 
        

    }, [])


    return (
        <div>
            {
                user ? (
                    <div className="card">
                        <img src={user.img} class="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">Bienvenido! {user.name}</h5>
                            <p className="card-text">
                                {user.phone}
                            </p>
                        </div>
                    </div>
                ) : (
                    <span>Buscando usuario...</span>
                )
            }

        </div>
    )
}
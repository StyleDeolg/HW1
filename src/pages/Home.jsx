import { useNavigate } from 'react-router-dom'

export default function Home() {

    const navigate = useNavigate()

    const goToTask = () => {
        navigate('/task1')
    }

    return (
        <div className="d-flex justify-content-center align-items-center">
            <button className="btn btn-primary btn-lg" onClick={goToTask}>
                Задания!
            </button>
        </div>
    )
}


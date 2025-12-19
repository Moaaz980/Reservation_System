import React , {useState , useEffect} from 'react';
import { useNavigate , Link } from 'react-router-dom';
import axios from 'axios';
import { DashboardCard } from './cardDashbord';

export function Dashboard() {

  const navigate = useNavigate();

  const [user , setUser] = useState(null);
  const [err , setErr] = useState(null);

  const alLogOut = () => {
    localStorage.removeItem('token');
    navigate('/loginPage');
  }

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    axios.get('http://localhost:8080/api/users/infoUser' , {
      headers: {
        Authorization: `Bearer ${token}` ,
      } ,
    })
    .then(ris => {
      setUser(ris.data);
    })
    .catch(er => setErr(er.response.data));
  } , []);

  const handleIndietro = () => {
    navigate('/landingPage');
  }


  return (
    <div className='dashboard'>
      {err && <p>{err}</p>}
      <div className="header">
        <h1 className='tit-dash'>User dashboard</h1>
      </div>
      <div className="inf-user">
        {user && <p>username: {user.username}</p>}
        {user && <p>role: {user.Role}</p>}
        <nav>
          <Link to='/reservations'>Prenotazioni</Link>
        </nav>
        <button onClick={alLogOut}>Logout</button>
      </div>
      <div className="cards">
        <DashboardCard />
      </div>
      <button className='back' onClick={handleIndietro}>Indietro</button>
    </div>
  );
}

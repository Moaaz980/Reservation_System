import React , {useState , useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom'
import axios from 'axios';

export function DashboardCard()  {

  const navigate = useNavigate();

  const [messaggio , setMessaggio] = useState('');

  const [listaPrenotazioni , setListaPrenotazioni] = useState([]);

  const [caricamento , setCaricamento] = useState(false);

  const [error , setError] = useState(null);


  const alClick = (id) => {
    navigate(`/reservationForm/${id}`);
  }

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        setCaricamento(true);
        const req = await axios.get('http://localhost:8080/api/disponibili/spazi' , {
          headers: {
            Authorization: `Bearer ${token}`
          } ,
        });
        setCaricamento(false);
        setMessaggio(req?.data?.message);
        setListaPrenotazioni(req?.data?.data);
      }
      catch (e) {
        setCaricamento(false);
        setError(e?.response.data?.message);
      }
    }
    fetchData();
  } , []);

  return (
    <div className="container">
      <div className="messaggi">
        {caricamento && <h5 className='caricaPre'>Caricamento...</h5>}
        {messaggio && <h5 className='messPre'>{messaggio}</h5>}
        {error && <h5 className='errPre'>{error}</h5>}
      </div>
      <div  className='lista-prenotazioni'>
      {listaPrenotazioni.map(el => {
        return <div key={el.id} className="card">
          <h3>Prenota risorsa num {el.id}</h3>
          <p>Capacità: {el.capacity}</p>
          <p>Descrizione: {el.description}</p>
          <p>Nome: {el.name}</p>
          <p>
            Status: {
            el.status ? 'Dipsonibile' : 'Non disponibile'
            }
          </p>
          <button onClick={() => alClick(el.id)}>Prenota</button>
        </div>
      })}
    </div>
    </div>
  );
}
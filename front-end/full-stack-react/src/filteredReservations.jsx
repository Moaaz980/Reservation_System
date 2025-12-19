import { useNavigate, useParams } from "react-router-dom";
import { useState , useEffect } from 'react';
import axios from "axios";

export function FilteredReservations() {

  const {valoreRicerca} = useParams();

  const navigate = useNavigate();

  const valoreOriginale = decodeURIComponent(valoreRicerca);

  const [caricamento , setCaricamento] = useState(false);

  const [risposta , setRisposta] = useState({
    lista: [] ,
    message: ''
  });

  const handleIndietro = () => {
    navigate('/reservations');
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        setCaricamento(true);
        const req = await axios.get(`http://localhost:8080/api/reservation/filter/${valoreOriginale}` , {headers: {Authorization: `Bearer ${token}`}});
        setCaricamento(false);
        const res = await req?.data;
        setRisposta(p => ({...p , lista: res?.data}));
      }
      catch(error) {
        setRisposta(pr => ({...pr , message: error?.response?.data?.messaggio}));
        setCaricamento(false);
      }
    }
    fetchData();
  } , []);

  return (
    <div className="container-filtri">
      {caricamento && <p>Caricamento...</p>}
      {risposta.lista.length !== 0 ? (
        <div className="listaPrenotazioni">
          <h3 className='titolo'>All prenotations of that user of : {valoreOriginale}</h3>
          <div className="cards">
            {risposta.lista.map(prenotazione => {
              return <div className='card'>
                <h3>Prenotazione n: {prenotazione.id}</h3>
                <p>Data: {prenotazione.data}</p>
                <p>Start time: {prenotazione.startTime}</p>
                <p>End time: {prenotazione.endTime}</p>
                <p>Space id: {prenotazione.space.id}</p>
                <p>User id: {prenotazione.user.id}</p>
                <p>Username: {prenotazione.user.username}</p>
              </div>
            })}
          </div>
        </div>
      ) : (
        <p className='err-par'>{risposta.message}</p>
      )}
      <button onClick={handleIndietro}>Indietro</button>
    </div>
  );
}
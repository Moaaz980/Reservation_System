import React , {useState} from 'react';
import {useParams , useNavigate} from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

export function ReservationForm() {

  const {id} = useParams();

  const navigate = useNavigate();

  const [values , setValues] = useState({
    startTime: '' ,
    endTime: '' ,
    note: '' ,
    persons: 0 ,
    data: ''
  });

  const [risposta , setRisposta] = useState(null);

  const [error , setError] = useState(null);

  const [loading , setLoading] = useState(false);

  const [globalError , setGlobalError] = useState(false);


  const handleChange = (eve) => {
    const {name , value} = eve.target;
    setValues(pr => ({...pr , [name]:value}));
  }


  const handleIndietro = () => {
    navigate('/dashbord');
  }

  const handleSubmit = (ev) => {

    ev.preventDefault();

    const validi = Object.values(values).every(el => el !== '');

    if (!validi) {
      setGlobalError(true);
      setTimeout(() => {
        setGlobalError('');
      } , 2000);
    }
    else {
      setLoading(true);
      const token = localStorage.getItem('token');
      axios.post('http://localhost:8080/api/reservation/prenotation' , {resourceId: id , ...values} ,
        {headers: {Authorization: `Bearer ${token}`}}
      )
      .then(res => {
        setRisposta(res?.data?.messaggio);
        setTimeout(() => {
          setRisposta('');
        } , 1000);
        setLoading(false);
        setValues(pr => ({...pr  , note: '' , persons: 0 , data: '' , startTime: '' , endTime: ''}));
      })
      .catch(err => {
        setLoading(false);
        setError(err?.response?.data?.messaggio || 'errore generico');
            setTimeout(() => {
            setError('');
            setValues(pr => ({...pr  , note: '' , persons: 0 , data: '' , startTime: '' , endTime: ''}));
        } , 1000);
        if (err.response.status === 403) {
          navigate('/loginPage');
        }
      })
    }
  }

  return (
    <form className='form-prenotazioni' onSubmit={handleSubmit}>

      {loading && <p>Caricamento...</p>}
      {risposta && <p className='succ-par'>{risposta}</p>}
      {error && <p className='err-par'>{error}</p>}

      <h2>Prenotazione per risorsa {id}</h2>
      <input type="time" name="startTime" value={values.startTime} onChange={handleChange} />
      <input type="time" name="endTime" value={values.endTime} onChange={handleChange} />
      <input type="text" name="note" placeholder='note' value={values.note} onChange={handleChange} />
      <input type="number" name="persons" placeholder='numero di persone' value={values.persons} onChange={handleChange} />
      <input type="date" name="data" value={values.data} onChange={handleChange} />
      {globalError && <p className='globErr'>Compila tutti i campi</p>}
      <input type="submit" value="Conferma" />
      <button onClick={handleIndietro}><FontAwesomeIcon icon={faArrowLeft}/>Indietro</button>
    </form>
  );
}

import axios from "axios";
import React from "react";
import { useState , useEffect} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, useParams } from "react-router-dom";

export function UpdateForm() {

  const {id} = useParams();

  const navigate = useNavigate();

  const [prenotazione , setPrenotazione] = useState({
    startTime: '' ,
    endTime: '' ,
    data: '' ,
    space: {id: ''} ,
    user: {id: ''}
  });

  const [updateMess , setUpdateMess] = useState({
    messaggio: '' ,
    errore: ''
  });

  const [prenotationDates , setPrenotationDates] = useState({
    note: '' ,
    persons: 0 ,
  });

  const [globErr , setGlobErr] = useState('');

  const [error , setError] = useState('');

  const [caricamento , setCaricamento] = useState(false);

  const handleChange = (ev) => {
    const {name , value} = ev.target;
    setPrenotazione(p => ({...p , [name]: value}));
  }

    const handleChange2 = (ev) => {
    const {name , value} = ev.target;
    setPrenotationDates(p => ({...p , [name]: value}));
  }


  const handleIndietro = () => {
    navigate('/dashbord');
  }

  useEffect(() => {
    const fetchRisorsa = async () => {
      try {
        const token = localStorage.getItem('token');
        setCaricamento(true);
        const req = await axios.get(`http://localhost:8080/api/reservation/update/${id}` , {
          headers : {
            Authorization: `Bearer ${token}`
          } ,
        });
        const resp = await req?.data;
        setCaricamento(false);
        setPrenotazione(resp.reservazione);
      }
      catch (error) {
        setCaricamento(false);
        setError(error?.response?.data.message);
      }
    }
    fetchRisorsa();
  } , []);


  const handleSubmit = (eve) => {
    eve.preventDefault();

    const validi = Object.values({...prenotazione , ...prenotationDates}).every(value => value !== '');

    if (!validi) {
      setGlobErr('Compila tutti i campi');
      setTimeout(() => {
      setGlobErr('');
      } , 2000);
    }
    else {
      const modificaRisorsa = async () => {
        try {

          const token = localStorage.getItem('token');
          const {note , persons} = prenotationDates;
          const {startTime , endTime , data} = prenotazione;

          setCaricamento(true);
          const req = await axios.put(`http://localhost:8080/api/reservation/modifica/${id}` , {resourceId: id , note , persons , startTime , endTime , data} ,
            {
              headers : {Authorization: `Bearer ${token}`}
            }
          );
          const res = await req?.data;
          setCaricamento(false);
          setPrenotazione(p => ({...p , startTime: '' , endTime: '' , data: ''}));
          setPrenotationDates(pr => ({...pr , note: '' , persons: ''}));
          setUpdateMess(p => ({...p , messaggio: res?.messaggio}));
          setTimeout(() => {
          setUpdateMess(p => ({...p , messaggio: ''}));
          }, 2000);
        }
        catch(errore) {
          setCaricamento(false);
          setUpdateMess(pr => ({...pr , errore: errore?.response?.data?.messaggio}));
          setTimeout(() => {
          setUpdateMess(p => ({...p , errore: ''}));
          }, 2000);
        }
      }
      modificaRisorsa();
    }
  }
  return (
    <form className='form-modifica' onSubmit={handleSubmit}>
      {
        prenotazione ? (
          <div className="container">
          {updateMess.messaggio && <p className='succ-par'>{updateMess.messaggio}</p>}
          {updateMess.errore && <p className='err-par'>{updateMess.errore}</p>}
          {caricamento && <p className='cari-par'>Caricamento...</p>}
          <h3>Modifica prenotazine n: {id} per risorsa n: {prenotazione.space.id}</h3>
          <input type="time" name="startTime" value={prenotazione.startTime} onChange={handleChange} />
          <input type="time" name="endTime" value={prenotazione.endTime} onChange={handleChange} />
          <input type="text" name="note" placeholder='note' value={prenotationDates.note} onChange={handleChange2} />
          <input type="number" name="persons" placeholder='numero di persone' value={prenotationDates.persons} onChange={handleChange2} />
          <input type="date" name="data" value={prenotazione.data} onChange={handleChange} />
          {globErr && <p className='glob-err'>{globErr}</p>}
          <input type="submit" value="Modifica" />
          <button onClick={handleIndietro}><FontAwesomeIcon icon={faArrowLeft}/>Indietro</button>
          </div>
        ) :
        (
          <p className="err-par">{error}</p>
        )
      }
    </form>
  );
}
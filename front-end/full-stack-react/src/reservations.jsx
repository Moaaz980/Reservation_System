
import React from 'react';
import axios from 'axios';
import { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';


export const Prenotazioni = () => {

  const [caricamento , setCaricamento] = useState(false);

  const [risposta , setRisposta] = useState({
    message: '' ,
    data: [] ,
    messErr: ''
  });

  const [valoreRicerca , setValoreRicerca] = useState('');

  const [errorMessage , setErrorMessage] = useState(false);


  const handleChange = (ev) => {
    setValoreRicerca(ev.target.value);
  }

  const navigate = useNavigate();


  const modifyPrenotation = (id) => {
    navigate(`/updateForm/${id}`);
  }

  const eliminaPrenotation = (id) => {
    navigate(`/popup/${id}`);
  }

  const handleIndietro = () => {
    navigate('/dashbord');
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        setCaricamento(true);
        const req = await axios.get('http://localhost:8080/api/users/listaUser' , {headers: {Authorization: `Bearer ${token}`}});
        setCaricamento(false);
        const res = await req?.data || 'Errore di risposta';
        setRisposta(pr => ({...pr , message: res.message , data: res.data}));
      }
      catch (error) {
        setCaricamento(false);
        setRisposta(p => ({...p , messErr: error?.response?.data?.message}));
      }
    }
    fetchData();
  } , []);


  const handleClickButton = () => {
    if (valoreRicerca === '') {
      setErrorMessage(true);
      setTimeout(() => {
        setErrorMessage(false);
      } , 2000);
    }
    else {
      navigate(`/filteredReservations/${valoreRicerca}`);
    }

  }

  return (
    <div className='lista-prenotazioni'>
      <div className="main">
      {caricamento && <p>Caricamento...</p>}
      {risposta.message && <p className='succ-mess'>{risposta.message}</p>}
      <div className="search-bar">
      <FormControl className='select'>
        <InputLabel id="demo-simple-select-label">Name Space</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={valoreRicerca}
          onChange={handleChange}
        >
          <MenuItem value=''></MenuItem>
          <MenuItem value='sala sportiva'>Sala sportiva</MenuItem>
          <MenuItem value='aula studi'>Aula studi</MenuItem>
          <MenuItem value='spzio eventi'>Spazio eventi</MenuItem>
          <MenuItem value='spazio riunioni'>Spazio riunioni</MenuItem>
          <MenuItem value='kids area'>Kids area</MenuItem>
          <MenuItem value='spazio compleanno'>Spazio compleanno</MenuItem>
          <MenuItem value='spazio bom bom'>Spazio bom bom</MenuItem>
          <MenuItem value='stydy space'>Study space</MenuItem>
        </Select>
      </FormControl>
        {errorMessage && <p className='er-par'>Campo obbligatorio</p>}
        <button onClick={handleClickButton}>Search</button>
      </div>
      {risposta.messErr && <p className='err-mess'>{risposta.messErr}</p>}
      </div>

      <div className="container">
        {risposta.data.map(prenotazione => {
          return <div key={prenotazione.id}>
            <h4>User n: {prenotazione.user.id}</h4>
            <p>Data: {prenotazione.data}</p>
            <p>Data inizio: {prenotazione.startTime}</p>
            <p>Data fine: {prenotazione.endTime}</p>
            <p>Spazio n: {prenotazione.space.id}</p>
            <p>Prenotazione n: {prenotazione.id}</p>
            <p>Nome Spazio: {prenotazione.space.name}</p>
            <div className="buttons">
              <button onClick={() => modifyPrenotation(prenotazione.id)}>Modifica</button>
              <button onClick={() => eliminaPrenotation(prenotazione.id)}>Elimina</button>
            </div>
          </div>
        })}
      </div>
      <button onClick={handleIndietro}>Indietro</button>
    </div>
  );
}
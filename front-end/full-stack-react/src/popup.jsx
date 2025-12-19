import React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import {useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';


export function DeleteDialog() {

  const [open , setOpen] = useState(false);

  const navigate = useNavigate();

  const [risposta , setRisposta] = useState({
    messaggioSucc: '' ,
    messaggioErr: ''
  });

  const {id} = useParams();

  const handleIndietro = () => {
    navigate('/reservations');
  }

  return (
    <>

    <h1 className='tit-pop'>Eliminazione prenotazione n: {id}</h1>
    <div className="buttons-pop">
      <Button variant="contained"  color="primary" onClick={() => setOpen(true)}>
          Elimina prenotazione
      </Button>
    <button className='ind' onClick={handleIndietro}><FontAwesomeIcon icon={faArrowLeft}/>Indietro</button>
    </div>

      {risposta.messaggioSucc && <p className='sM'>{risposta.messaggioSucc}</p>}
      {risposta.messaggioErr && <p className='eM'>{risposta.messaggioErr}</p>}

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Confermi l'eliminazione?</DialogTitle>
        <DialogContent>
          Questa azione non può essere annullata.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annulla</Button>
          <Button color="error" onClick={() => {
              const fetch =  async () => {
                console.log(id)
                const token = localStorage.getItem('token');
                try {
                  const req = await axios.delete(`http://localhost:8080/api/reservation/cancella/${id}` ,  {headers: {Authorization: `Bearer ${token}`}});
                  const res = req?.data;
                  setRisposta(p => ({...p , messaggioSucc: res.messaggio}));
                  setTimeout(() => {
                    setRisposta(p => ({...p , messaggioSucc: ''}));
                  } , 2000);
                }
                catch(error) {
                  setRisposta(pr => ({...pr , messaggioErr: error?.response?.data?.messaggio}));
                  setTimeout(() => {
                    setRisposta(pr => ({...pr , messaggioErr: ''}));
                  } , 2000);
                }
              }
              fetch();
              setOpen(false);
          }}>
            Elimina
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
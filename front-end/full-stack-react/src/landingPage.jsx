import React from 'react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className='container-land'>
      <h3>Sistema prenotazione spazi</h3>
      <div className="buttons">
        <Link to='/registerPage'>
          <button>Utente nuovo</button>
        </Link>
        <Link to='/loginPage'>
          <button>Nostro utente</button>
        </Link>
      </div>
    </div>
  );
}

import React from 'react';
import { HomePage } from './landingPage';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import { Registration } from './registerPage';
import { Login } from './loginPage';
import { Dashboard } from './dashbord';
import { PrivateRoute } from './rottaPrivata';
import { Prenotazioni } from './reservations';
import { ReservationForm } from './reservationForm';
import { UpdateForm } from './updateForm';
import { DeleteDialog } from './popup';
import { FilteredReservations } from './filteredReservations';

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/loginPage' element={<Login />} />
      <Route path='/registerPage' element={<Registration />} />
      <Route path='/dashbord' element={<PrivateRoute>
      <Dashboard />
      </PrivateRoute>}/>
      <Route path='/reservations' element={<Prenotazioni />} />
      <Route path='/reservationForm/:id' element={<ReservationForm />} />
      <Route path='/updateForm/:id' element={<UpdateForm />} />
      <Route path='/popup/:id' element={<DeleteDialog />} />
      <Route path='/filteredReservations/:valoreRicerca' element={<FilteredReservations />}/>
      <Route path='/landingPage' element={<HomePage />}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App

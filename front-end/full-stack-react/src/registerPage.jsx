import React , {useState} from 'react';
import { useShowPassword } from './togglePassword';
import { useValidation } from './validation';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const Registration = () => {

  const [credenziali , setCredenziali] = useState({
    username: '' ,
    password: ''
  });

  const nav = useNavigate();

  const {showPassword , togglePassword} = useShowPassword();

  const {touched , error , setError , validazione , setTouched} = useValidation();

  const [loading , setLoading] = useState(false);

  const [ris , setRis] = useState(null);

  const [er , setEr] = useState(null);

  const alChange = (ev) => {
    const {name , value} = ev.target;
    setCredenziali(pr => ({...pr , [name]: value}));

    if (touched[name]) {setError(pr => ({...pr , [name]: ''}));}
  }

  const goBack = () => {
    nav('/landingPage');
  }

  const alSubmit = (ev) => {
    ev.preventDefault();

    setRis(null);
    setEr(null);

    const newTouched = {};
    const newError = {};

    Object.keys(credenziali).forEach(chiave => {
      newTouched[chiave] = true;
      newError[chiave] = credenziali[chiave] === '';
    })

    setTouched(newTouched);
    setError(newError);

    const validi = Object.values(credenziali).every(el => el !== '');

    if (validi) {
      setLoading(true);
      axios.post('http://localhost:8080/api/users/registerPage' , credenziali)
      .then(res => {
        setRis(res.data);
        setCredenziali(pr => ({...pr , username: '' , password: ''}));
        setLoading(false);
      })
      .catch(err => {
        setEr(err.response.data)
        setLoading(false);
      });
    }
  }

  return (
    <form className='form-2' onSubmit={alSubmit}>

    {loading && <p>Caricamento...</p>}
    {ris && <p className='succ-par'>{ris.messaggio}</p>}
    {er && <p className='er-par'>{er.messaggio}</p>}

    <h3>Register</h3>
    <input type="text" name='username' placeholder='username' value={credenziali.username} onChange={alChange} onBlur={validazione} />
    {error.username && <p className='err-par'>username field is required</p>}
    <input type={showPassword ? 'text' : 'password'} name='password' placeholder='password' value={credenziali.password} onChange={alChange} onBlur={validazione}  />
    {error.password && <p className='err-par'>password field is required</p>}
    <div className="password-section">
    <label htmlFor="che-box">Mostra password</label>
    <input type="checkbox" name="checkbox" id="che-box" checked={showPassword} onChange={togglePassword} />
    </div>
    <input type="submit" value="Register" disabled={loading} />
    <button onClick={goBack}>Indietro</button>
    </form>
  );
}

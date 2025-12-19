import React , {useEffect, useState} from 'react';
import { useShowPassword } from './togglePassword';
import { useValidation } from './validation';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


export const Login = () => {

  const [credentials , setCredentials] = useState({
    username: '' ,
    password: ''
  });

  const {showPassword , togglePassword} = useShowPassword();

  const {touched , error , setError , validazione , setTouched} = useValidation();

  const [globalError , setGlobalError] = useState(false);

  const [risDati , setRisDati] = useState(null);

  const [loading , setLoading] = useState(false);

  const [risError , setRisError] = useState(null);

  const navigate = useNavigate();

  const handleChange = (ev) => {
    const {name , value} = ev.target;
    setCredentials(pr => ({...pr , [name]: value}));

    if (touched[name]) {setError(pr => ({...pr , [name]: ''}));}
  }

    const handleIndietro = () => {
    navigate('/landingPage');
  }

  useEffect(() => {
    const valido = Object.values(credentials).every(valore => valore !== '');
    setGlobalError(!valido);
  } , [credentials]);


  const alSubmit = (eve) => {
    eve.preventDefault();

    setRisDati(null);
    setRisError(null);

    const nuovoTouced = {};
    const nuovoError = {};

    Object.keys(credentials).forEach(chiave => {
      nuovoTouced[chiave] = true;
      nuovoError[chiave] = credentials[chiave] === '';
    });

    setTouched(nuovoTouced);
    setError(nuovoError);

    const validi = Object.values(credentials).every(el => el !== '');
    setGlobalError(!validi);

    if (validi) {
      setLoading(true);
      axios.post('http://localhost:8080/api/users/loginPage' , credentials)
      .then(ris => {
        setRisDati(ris.data);
        localStorage.setItem('token' , ris.data.token);
        setCredentials(pr => ({...pr , username: '' , password: ''}));
        setLoading(false);
        setTimeout(() => {
          navigate('/dashbord');
        }, 1000);
      })
      .catch(err => {
        setRisError(err?.response?.data || 'errore sconosciuto');
        setLoading(false);
      });
    }
  }

  return (
    <form className='form-1' onSubmit={alSubmit}>

    {risDati && <p className='con-par'>{risDati.message}</p>}
    {risError && <p className='cre-err'>{risError.message}</p>}
    {loading && <p>Caricamento...</p>}

    <h3>Login</h3>
    <input type="text" name='username' value={credentials.username} placeholder='username' onChange={handleChange} onBlur={validazione} />
    {error.username && <p className='err-par'>username filed is required</p>}
    <input type={showPassword ? 'text' : 'password'} name='password' value={credentials.password} placeholder='password' onChange={handleChange} onBlur={validazione} />
    {error.password && <p className='err-par'>password filed is requird</p>}
    <div className="password-section">
    <label htmlFor="ch-bo">Mostra password</label>
    <input type="checkbox" name="che-box" id="ch-bo" checked={showPassword} onChange={togglePassword} />
    </div>
    {globalError && <p className='glo-err'>Compila tutti i campi</p>}
    <input type="submit" value="Login" disabled={loading} />
    <button onClick={handleIndietro}>Indietro</button>
    </form>
  );
}
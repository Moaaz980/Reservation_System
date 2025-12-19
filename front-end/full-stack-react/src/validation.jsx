import React , { useState } from 'react';

export function useValidation() {
    const [touched , setTouched] = useState({
      username: false ,
      password: false
    });

    const [error , setError] = useState({
      username: false ,
      password: false ,
      email: ''
    });

    const validazione = (ev) => {
      const {name , value} = ev.target;
      setTouched(pr => ({...pr , [name]: true}));
      if (value === '') {setError(pr => ({...pr , [name]: true}));}
      else {setError(pr => ({...pr , [name]:false}));}
    }

    return ({touched , error , setError ,  validazione , setTouched});
}

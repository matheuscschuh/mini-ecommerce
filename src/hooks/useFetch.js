import { useState, useEffect } from "react";

export default function useFetch(funcaoDeBusca) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [gatilho, setGatilho] = useState(0);

  function recarregar() {
    setGatilho((g) => g + 1);
  }                    
        

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      setLoading(true);
      setError(null);
      try {
        const resultado = await funcaoDeBusca();
        if (ativo) setData(resultado);
      } catch (e) {
        if (ativo) setError(e.message);
      } finally {
        if (ativo) setLoading(false);
      }
    }

    carregar();

    return() => {
        ativo = false;
    };

    
  }, [funcaoDeBusca, gatilho]);

  return { data, loading, error, recarregar };
}
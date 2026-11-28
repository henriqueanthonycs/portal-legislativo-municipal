import { useState, useEffect } from 'react'

function useLocalStorage(chave, valorInicial) {

  // Recupera os dados armazenados no navegador.
  const [valor, setValor] = useState(() => {
    try {
      const dadosSalvos = localStorage.getItem(chave)

      return dadosSalvos
        ? JSON.parse(dadosSalvos)
        : valorInicial

    } catch {
      return valorInicial
    }
  })

  // Salva os dados sempre que o estado for alterado.
  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor))
  }, [chave, valor])

  return [valor, setValor]
}

export default useLocalStorage
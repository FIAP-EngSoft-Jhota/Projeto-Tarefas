import { useState,useEffect } from "react"

const Tarefas = () => {

    // HOOK- useState= Manipula o estado da variável
    const [tarefas,setTarefas]=useState(()=>{
         const salvarDados = localStorage.getItem("items-tarefas");
         return salvarDados ? JSON.parse(salvarDados):[];
    });
    const [campo,setCampo]=useState('');

    //HOOK-useEffect - realiza um efeito colateral , no exmeplo vai 
    //atualizar em tempo real a tarefa criada

    useEffect(()=>{
        localStorage.setItem("items-tarefas", JSON.stringify(tarefas)); 
    }, [tarefas])

    // Arrow function adicionar campo
    const AdicionarTarefa =(e)=>{
        e.preventDefault();
        if(!campo.trim()) return;

        const novaTarefa = {
            id:Date.now(),
            text:campo,
        };

    

        setTarefas([...tarefas,novaTarefa]);
        setCampo('')
    };

    const RemoverTarefa = (id) => {
        const alterarTarefas = tarefas.filter((tarefa) => {tarefa.id !== id})
        setTarefas(alterarTarefas);
    };

  return (
    <>
    <div className="todo-container">
        <h1>Lista de Tarefas</h1>
        <form onSubmit={AdicionarTarefa} className="todo-form">
            <input
                type="text"
                value={campo}
                placeholder="Digite uma nova tarefa..."
                className="todo-input"
                onChange={(e) => setCampo(e.target.value)}
            />
            <button type="submit" className="btt-adicionar">
                Adicionar
            </button>
        </form>
        <ul className="todo-list">
            {tarefas.map((tarefa) => (
                <li key={tarefa.id} className="todo-item">
                    {tarefa.text}
                    <button onClick={() => RemoverTarefa(tarefa.id)}>Remover</button>
                </li>
            ))}
        </ul>
    </div>
    </>
)}

export default Tarefas

import {useState,useEffect} from 'react';
const API=import.meta.env.VITE_API_URL;
const vazio={nome:'',descricao:'',preco:'',categoria:'',imagem:''};
export default function App(){
  const [token,setToken]=useState(localStorage.getItem('t'));
  const [email,setEmail]=useState(''),[senha,setSenha]=useState(''),[msg,setMsg]=useState('');
  const [books,setBooks]=useState([]);
  const [f,setF]=useState(vazio);
  const load=()=>fetch(API+'/books').then(r=>r.json()).then(setBooks);
  useEffect(()=>{if(token)load()},[token]);
  const post=(p,b,h={})=>fetch(API+p,{method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b)}).then(async r=>({ok:r.ok,d:await r.json()}));
  const login=async()=>{const {ok,d}=await post('/login',{email,senha});if(ok){localStorage.setItem('t',d.token);setToken(d.token)}else setMsg(d.erro)};
  const reg=async()=>{const {ok,d}=await post('/register',{email,senha});setMsg(ok?'Cadastrado! Faça login.':d.erro)};
  const add=async e=>{e.preventDefault();await post('/books',{...f,preco:Number(f.preco)},{Authorization:'Bearer '+token});setF(vazio);load()};
  const c=k=>({value:f[k],onChange:e=>setF({...f,[k]:e.target.value})});
  if(!token)return(<div className="login"><h2>📚 Login</h2>
    <input placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)}/>
    <input type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)}/>
    <button onClick={login}>Entrar</button> <button onClick={reg}>Cadastrar</button><p>{msg}</p></div>);
  return(<div className="box"><button className="sair" onClick={()=>{localStorage.removeItem('t');setToken(null)}}>Sair</button>
    <h2>📚 Cadastrar Livro</h2>
    <form onSubmit={add}>
      <input required placeholder="Nome" {...c('nome')}/>
      <input required placeholder="Descrição" {...c('descricao')}/>
      <input required type="number" step="0.01" placeholder="Preço" {...c('preco')}/>
      <input required placeholder="Categoria" {...c('categoria')}/>
      <input placeholder="URL da imagem (opcional)" {...c('imagem')}/>
      <button>Salvar</button></form>
    <h2>Livros</h2>
    <div className="grid">
      {books.map(b=><div key={b._id} className="card">
        {b.imagem&&<img src={b.imagem}/>}
        <h3>{b.nome}</h3><p>{b.descricao}</p><small>{b.categoria}</small>
        <b className="preco">R$ {Number(b.preco).toFixed(2)}</b></div>)}
    </div></div>);
}

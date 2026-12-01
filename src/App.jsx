import {useState,useEffect} from 'react';
const API=import.meta.env.VITE_API_URL;
const box={maxWidth:900,margin:'20px auto',fontFamily:'sans-serif',padding:10};
const inp={display:'block',margin:'6px 0',padding:8,width:'100%',boxSizing:'border-box'};
export default function App(){
  const [token,setToken]=useState(localStorage.getItem('t'));
  const [email,setEmail]=useState(''),[senha,setSenha]=useState(''),[msg,setMsg]=useState('');
  const [books,setBooks]=useState([]);
  const [f,setF]=useState({nome:'',descricao:'',preco:'',categoria:'',imagem:''});
  const load=()=>fetch(API+'/books').then(r=>r.json()).then(setBooks);
  useEffect(()=>{if(token)load()},[token]);
  const post=(p,b,h={})=>fetch(API+p,{method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b)}).then(async r=>({ok:r.ok,d:await r.json()}));
  const login=async()=>{const {ok,d}=await post('/login',{email,senha});if(ok){localStorage.setItem('t',d.token);setToken(d.token)}else setMsg(d.erro)};
  const reg=async()=>{const {ok,d}=await post('/register',{email,senha});setMsg(ok?'Cadastrado! Faça login.':d.erro)};
  const add=async e=>{e.preventDefault();await post('/books',{...f,preco:Number(f.preco)},{Authorization:'Bearer '+token});setF({nome:'',descricao:'',preco:'',categoria:'',imagem:''});load()};
  if(!token)return(<div style={{...box,maxWidth:320}}><h2>Login</h2>
    <input style={inp} placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)}/>
    <input style={inp} type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)}/>
    <button onClick={login}>Entrar</button> <button onClick={reg}>Cadastrar</button><p>{msg}</p></div>);
  return(<div style={box}><button style={{float:'right'}} onClick={()=>{localStorage.removeItem('t');setToken(null)}}>Sair</button>
    <h2>Cadastrar Livro</h2>
    <form onSubmit={add}>
      <input style={inp} required placeholder="Nome" value={f.nome} onChange={e=>setF({...f,nome:e.target.value})}/>
      <input style={inp} required placeholder="Descrição" value={f.descricao} onChange={e=>setF({...f,descricao:e.target.value})}/>
      <input style={inp} required type="number" step="0.01" placeholder="Preço" value={f.preco} onChange={e=>setF({...f,preco:e.target.value})}/>
      <input style={inp} required placeholder="Categoria" value={f.categoria} onChange={e=>setF({...f,categoria:e.target.value})}/>
      <input style={inp} placeholder="URL da imagem (opcional)" value={f.imagem} onChange={e=>setF({...f,imagem:e.target.value})}/>
      <button>Salvar</button></form>
    <h2>Livros</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:12}}>
      {books.map(b=><div key={b._id} style={{border:'1px solid #ccc',borderRadius:8,padding:10}}>
        {b.imagem&&<img src={b.imagem} style={{width:'100%',height:140,objectFit:'cover'}}/>}
        <h3>{b.nome}</h3><p>{b.descricao}</p><small>{b.categoria}</small><b style={{display:'block'}}>R$ {Number(b.preco).toFixed(2)}</b></div>)}
    </div></div>);
}

import { useState } from 'react';
import { supabase } from './supabase';
export default function App(){
 const [tab,setTab]=useState('Início'); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState(''); const [msg,setMsg]=useState('');
 const [session,setSession]=useState(false);
 async function login(){ if(!supabase){setMsg('Configuração do Supabase não encontrada.');return;} const {error}=await supabase.auth.signInWithPassword({email,password}); setMsg(error?error.message:'Login realizado.'); if(!error)setSession(true); }
 async function signup(){ if(!supabase){setMsg('Configuração do Supabase não encontrada.');return;} const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name}}}); setMsg(error?error.message:'Cadastro enviado! Aguarde a aprovação do administrador.'); }
 return <main><header><div className="ball">🎾</div><div><small>CLUBE DE TÊNIS</small><h1>Tênis Club Vale</h1></div></header>
 {!session ? <section className="login"><h2>Bem-vindo ao clube</h2><p>Entre ou solicite seu acesso para acompanhar desafios e ranking.</p><input placeholder="Seu nome (para cadastro)" value={name} onChange={e=>setName(e.target.value)}/><input placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)}/><input placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><button onClick={login}>Entrar</button><button className="secondary" onClick={signup}>Criar cadastro</button>{msg&&<p className="message">{msg}</p>}</section>
 : <><nav>{['Início','Ranking','Desafios','Agenda','Perfil'].map(t=><button className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</nav><section><h2>{tab}</h2>{tab==='Início'?<><p>Bem-vindo ao Tênis Club Vale.</p><div className="tiles"><article><b>Ranking</b><span>Acompanhe as vitórias e derrotas.</span></article><article><b>Desafios</b><span>Convide outros jogadores para jogar.</span></article></div></>:<p>Esta área será conectada aos dados do clube na próxima etapa.</p>}</section></>}
 <footer>Uma comunidade. Uma paixão. 🎾</footer></main>
}
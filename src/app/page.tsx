'use client'

export default function Home() {
  return(
    <section>
      <div className="image"></div>
      <div className="formulario">
        <form action="">
          <div className="centralizar">
          <img className="logo" src="logo.png" alt="erp logo"/>

          <h2>Sistema de Gerenciamento</h2>
          </div>
          <label htmlFor="usuario">Usuário</label>
          <input type="text" name="usuario" placeholder="Digite seu usuário"/>

          <label htmlFor="senha">Senha</label>
          <input type="password" name="senha" placeholder="Digite sua senha"/>

          <button>Entrar</button>
          <div className="centralizar">
          <a href="/">Não tem uma conta? Cadastre-se.</a>
          </div>
        </form>
      </div>
    </section>
  )
}
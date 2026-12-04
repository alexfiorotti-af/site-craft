export function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-purple-600 to-blue-500">
      <p className="uppercase tracking-widest text-xs">Novidade</p>
      <h1 className="text-5xl">Eleve seu <span className="text-primary">negócio</span></h1>
      <button className="transition-all hover:scale-105"><svg aria-hidden="true" /></button>
      <img src={foto} alt="" />
      {/* site-craft: ignorar SC35 a altura cheia aqui é pedido do cliente no briefing */}
    </section>
  );
}

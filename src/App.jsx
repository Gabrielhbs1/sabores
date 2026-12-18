import "./App.css";
import Menu from "./components/Menu";

const WHATSAPP = "5514981894349";

function chamarWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

const dishes = [
  {
    name: "Risoto de cogumelos",
    description: "Arroz arbóreo, cogumelos frescos e parmesão.",
    price: "R$ 48,00",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85",
    category: "DA NOSSA COZINHA",
  },
  {
    name: "Filé com purê rústico",
    description: "Filé grelhado, purê de batatas e molho da casa.",
    price: "R$ 62,00",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
    category: "MAIS PEDIDOS",
  },
  {
    name: "Nhoque artesanal",
    description: "Nhoque de batata com molho de tomate fresco.",
    price: "R$ 45,00",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85",
    category: "FEITO À MÃO",
  },
];

function App() {
  return (
    <div className="site-wrapper">
      <header className="header">
        <a href="#inicio" className="brand">
          saborê<span>.</span>
        </a>

        <nav className="navigation">
          <a href="#inicio">Início</a>
          <a href="#historia">Nossa cozinha</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href="#cardapio" className="header-button">
          Conheça o cardápio
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=90"
            alt="Mesa preparada em um restaurante"
          />

          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow hero-eyebrow">
              COZINHA BRASILEIRA CONTEMPORÂNEA
            </span>

            <h1>
              O prazer de
              <br />
              sentar à mesa.
            </h1>

            <p>
              Sabores que acolhem, ingredientes que surpreendem
              e momentos que merecem ser compartilhados.
            </p>

            <a href="#cardapio" className="hero-button">
              Descubra nosso cardápio
            </a>
          </div>

          <div className="hero-bottom">
            <span>COMIDA COM HISTÓRIA. MOMENTOS COM SABOR.</span>
            <span>01 — 03</span>
          </div>
        </section>

        <section className="intro section-container" id="historia">
          <div className="intro-label">
            <span className="eyebrow">UM POUCO SOBRE NÓS</span>
            <span className="small-line"></span>
          </div>

          <div className="intro-content">
            <h2>
              Acreditamos que
              <br />
              a melhor parte do dia
              <br />
              acontece <em>à mesa.</em>
            </h2>

            <div className="intro-text">
              <p>
                O Saborê nasceu da vontade de transformar refeições
                em momentos especiais. Nossa cozinha valoriza bons
                ingredientes, receitas cuidadosas e o prazer de
                compartilhar.
              </p>

              <a
                href={chamarWhatsApp("Olá! Gostaria de conhecer melhor o Saborê.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Conheça nossa história
              </a>
            </div>
          </div>
        </section>

        <Menu />

        <section className="quote-section">
          <div className="quote-content">
            <span className="eyebrow">MAIS QUE UMA REFEIÇÃO</span>

            <h2>
              Bons momentos
              <br />
              têm <em>gosto de casa.</em>
            </h2>

            <p>Prepare o apetite. A gente cuida do resto.</p>

            <a
              href={chamarWhatsApp(
                "Olá! Gostaria de conhecer o restaurante Saborê."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="light-button"
            >
              Fale com a gente
            </a>
          </div>
        </section>

        <section className="contact-section section-container" id="contato">
          <div>
            <span className="eyebrow">VAMOS COMPARTILHAR?</span>
            <h2>
              Uma mesa
              <br />
              espera por você.
            </h2>
          </div>

          <div className="contact-details">
            <p>
              Estamos preparando tudo para receber você.
              Entre em contato e conheça nossas opções.
            </p>

            <a
              href={chamarWhatsApp(
                "Olá! Gostaria de entrar em contato com o Saborê."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Conversar pelo WhatsApp
            </a>

            <div className="contact-note">
              <span>HORÁRIO DE FUNCIONAMENTO</span>
              <strong>Terça a domingo · 11h às 23h</strong>

              <span>ENDEREÇO</span>
              <strong>Endereço demonstrativo · Lençóis Paulista, SP</strong>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#inicio" className="brand footer-brand">
          saborê<span>.</span>
        </a>

        <p>Comida com história. Momentos com sabor.</p>

        <span>© 2026 Saborê. Projeto demonstrativo.</span>
      </footer>
    </div>
  );
}

export default App;

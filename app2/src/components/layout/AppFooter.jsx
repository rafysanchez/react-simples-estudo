export function AppFooter() {
  return (
    <footer className="border-top bg-light py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span className="text-muted">© {new Date().getFullYear()} NutriBalance. Todos os direitos reservados.</span>
        <div className="d-flex gap-3">
          <a className="text-decoration-none" href="mailto:contato@nutribalance.com" aria-label="Enviar e-mail">
            contato@nutribalance.com
          </a>
          <span className="text-muted">CNPJ: 00.000.000/0001-00</span>
        </div>
      </div>
    </footer>
  );
}

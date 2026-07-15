describe('Testes de login', () => {
  for (let i = 1; i <= 100; i++)
  it.only('Login com sucesso', () => {
    
    //visita o site
    cy.visit('https://front.serverest.dev/login')
    //digita email e senha
    cy.get('[data-testid="email"]').type('qateste@qateste.com.br')
    cy.get('[data-testid="senha"]').type('qateste')
    
    cy.get('[data-testid="entrar"]').click()
    //clica em cadastrar produtos
    cy.get('[data-testid="cadastrarProdutos"]').click()
    //verifica se o cadastro foi realmente aberto
   cy.get('h1').contains('Cadastro de Produtos')

    const nomeProduto = `Produto ${Date.now()}`
    cy.get('[data-testid="nome"]').type(nomeProduto)
   cy.get('[data-testid="preco"]').type('2')
   cy.get('[data-testid="descricao"]').type('meu primeiro teste automatizado')
    cy.get('[data-testid="quantity"]').type('10')
    cy.get('[data-testid="cadastarProdutos"]').click()
    cy.get
    
  })

  it('Login com falha', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('qateste@qateste.com.br')
    cy.get('[data-testid="senha"]').type('12345678910')
    cy.get('[data-testid="entrar"]').click()
    cy.get('.alert > :nth-child(2)').contains('Email e/ou senha inválidos')
})
  it('Login com ', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('qateste@qateste.com.br')
    cy.get('[data-testid="senha"]').type('qateste')
    cy.get('[data-testid="entrar"]').click()
    
})

})
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Newsletter from '@/components/Newsletter';

const faqCategories = [
  { id: 'pedidos', name: 'Pedidos', icon: 'fa-shopping-bag' },
  { id: 'pagamento', name: 'Pagamento', icon: 'fa-credit-card' },
  { id: 'entrega', name: 'Entrega', icon: 'fa-truck' },
  { id: 'devolucoes', name: 'Devoluções', icon: 'fa-undo' },
  { id: 'conta', name: 'Minha Conta', icon: 'fa-user' },
  { id: 'produtos', name: 'Produtos', icon: 'fa-tag' }
];

const faqItems = [
  {
    category: 'pedidos',
    question: 'Como faço para acompanhar meu pedido?',
    answer: 'Você pode acompanhar seu pedido através da área "Meus Pedidos" em sua conta. Basta fazer login e clicar no pedido desejado para ver o status atual e o código de rastreamento.'
  },
  {
    category: 'pedidos',
    question: 'Posso alterar meu pedido após a confirmação?',
    answer: 'Pedidos confirmados não podem ser alterados. Recomendamos revisar cuidadosamente todos os detalhes antes de finalizar a compra. Caso precise alterar algo, entre em contato com nosso atendimento o mais rápido possível.'
  },
  {
    category: 'pedidos',
    question: 'O que fazer se meu pedido não chegar?',
    answer: 'Se seu pedido não chegar dentro do prazo estimado, entre em contato com nosso atendimento através do formulário de contato ou pelo telefone. Verificaremos a situação e providenciaremos uma solução.'
  },
  {
    category: 'pagamento',
    question: 'Quais formas de pagamento são aceitas?',
    answer: 'Aceitamos cartões de crédito (Visa, Mastercard, American Express, Elo), cartões de débito, PIX, boleto bancário e pagamento na entrega (para regiões específicas).'
  },
  {
    category: 'pagamento',
    question: 'É seguro comprar no site?',
    answer: 'Sim! Nosso site utiliza tecnologia SSL para criptografar todas as transações e dados pessoais. Além disso, não armazenamos dados completos de cartões de crédito.'
  },
  {
    category: 'pagamento',
    question: 'Posso parcelar minha compra?',
    answer: 'Sim, oferecemos parcelamento em até 12x sem juros no cartão de crédito para compras acima de R$ 100,00. O número de parcelas varia conforme o valor da compra.'
  },
  {
    category: 'pagamento',
    question: 'Quando será cobrado no meu cartão de crédito?',
    answer: 'A cobrança é feita no momento da aprovação do pedido pelo sistema da administradora do cartão. Isso geralmente ocorre em até 24 horas após a confirmação da compra.'
  },
  {
    category: 'entrega',
    question: 'Qual o prazo de entrega?',
    answer: 'O prazo de entrega varia de 3 a 15 dias úteis, dependendo da sua região e do tipo de produto. O prazo estimado é informado no carrinho de compras antes de finalizar o pedido.'
  },
  {
    category: 'entrega',
    question: 'Vocês entregam em todo o Brasil?',
    answer: 'Sim, realizamos entregas para todo o Brasil. Alguns produtos podem ter restrições para determinadas regiões ou ilhas, o que será informado durante o checkout.'
  },
  {
    category: 'entrega',
    question: 'Quanto custa o frete?',
    answer: 'O valor do frete é calculado automaticamente com base no CEP de entrega e dimensões do produto. Oferecemos frete grátis para compras acima de R$ 299,00 para capitais e regiões metropolitanas.'
  },
  {
    category: 'entrega',
    question: 'Preciso estar em casa para receber a entrega?',
    answer: 'Não obrigatoriamente. Você pode autorizar outra pessoa a receber ou deixar instruções específicas para o entregador. Em caso de ausência, o entregador deixará um aviso com instruções para agendar uma nova entrega.'
  },
  {
    category: 'devolucoes',
    question: 'Qual o prazo para devolução de produtos?',
    answer: 'Você tem até 30 dias após o recebimento do produto para solicitar a devolução, conforme o Código de Defesa do Consumidor.'
  },
  {
    category: 'devolucoes',
    question: 'Como faço para devolver um produto?',
    answer: 'Para devolver um produto, entre em contato com nosso atendimento e solicite a autorização. Após a aprovação, você receberá instruções para envio do produto. O reembolso será processado em até 10 dias úteis após o recebimento da devolução.'
  },
  {
    category: 'devolucoes',
    question: 'Quando recebo o reembolso de uma devolução?',
    answer: 'O reembolso é processado em até 10 dias úteis após o recebimento e análise do produto devolvido. O prazo para o valor aparecer na sua fatura depende da operadora do cartão ou banco.'
  },
  {
    category: 'devolucoes',
    question: 'Quem paga o frete da devolução?',
    answer: 'Se a devolução for por arrependimento, o frete é por conta do cliente. Em caso de produto defeituoso ou erro no envio, o frete é por nossa conta.'
  },
  {
    category: 'conta',
    question: 'Como faço para criar uma conta?',
    answer: 'Clique em "Minha Conta" no topo do site e selecione "Registrar". Preencha seus dados e crie uma senha. Você receberá um e-mail de confirmação para ativar sua conta.'
  },
  {
    category: 'conta',
    question: 'Esqueci minha senha. O que fazer?',
    answer: 'Clique em "Minha Conta" e depois em "Esqueci minha senha". Insira seu e-mail cadastrado e você receberá instruções para redefinir sua senha.'
  },
  {
    category: 'conta',
    question: 'Posso alterar meus dados cadastrais?',
    answer: 'Sim! Faça login em sua conta e acesse a opção "Meus Dados" para alterar informações como endereço, telefone e e-mail.'
  },
  {
    category: 'produtos',
    question: 'Os produtos têm garantia?',
    answer: 'Sim, todos os produtos possuem garantia legal de 90 dias conforme o Código de Defesa do Consumidor. Muitos produtos também possuem garantia estendida do fabricante, que varia de 1 a 3 anos.'
  },
  {
    category: 'produtos',
    question: 'Como sei se um produto é original?',
    answer: 'Trabalhamos apenas com produtos 100% originais, fornecidos por distribuidores autorizados e fabricantes diretos. Todos os produtos possuem nota fiscal e garantia oficial.'
  },
  {
    category: 'produtos',
    question: 'Os preços incluem impostos?',
    answer: 'Sim, todos os preços já incluem todos os impostos aplicáveis. Não há custos adicionais ocultos no momento da compra.'
  },
  {
    category: 'produtos',
    question: 'Os produtos são novos ou recondicionados?',
    answer: 'Todos os produtos vendidos são 100% novos e lacrados, salvo indicação em contrário na descrição do produto.'
  }
];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const filteredItems = faqItems.filter(item => {
    const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Header />
      <Navigation />
      <Breadcrumb title="Perguntas Frequentes" tree={[{ label: 'Início', url: '/' }, { label: 'FAQ', active: true }]} />

      <div className="section">
        <div className="container">
          <div className="section-title">
            <h3 className="title">Perguntas Frequentes</h3>
            <p>Encontre respostas para as dúvidas mais comuns</p>
          </div>

          <div className="row">
            <div className="col-md-3">
              <div className="faq-categories">
                <button
                  className={`faq-category-btn ${selectedCategory === 'todos' ? 'active' : ''}`}
                  onClick={() => setSelectedCategory('todos')}
                >
                  <i className="fa fa-question-circle"></i>
                  Todas as Perguntas
                </button>
                {faqCategories.map(category => (
                  <button
                    key={category.id}
                    className={`faq-category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <i className={`fa ${category.icon}`}></i>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-md-9">
              <div className="faq-search">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Digite sua dúvida ou palavra-chave..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <i className="fa fa-search"></i>
              </div>

              <div className="faq-items">
                {filteredItems.length === 0 ? (
                  <div className="alert alert-info">
                    <i className="fa fa-info-circle"></i>
                    Nenhuma pergunta encontrada com os filtros selecionados. Tente usar outros termos de busca.
                  </div>
                ) : (
                  filteredItems.map((item, index) => {
                    const originalIndex = faqItems.indexOf(item);
                    return (
                      <div
                        key={originalIndex}
                        className={`faq-item ${expandedItems[originalIndex] ? 'active' : ''}`}
                      >
                        <button
                          className="faq-question"
                          onClick={() => toggleItem(originalIndex)}
                        >
                          <span>{item.question}</span>
                          <i className={`fa ${expandedItems[originalIndex] ? 'fa-minus' : 'fa-plus'}`}></i>
                        </button>
                        <div className={`faq-answer ${expandedItems[originalIndex] ? 'show' : ''}`}>
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {filteredItems.length > 0 && (
                <div className="faq-contact">
                  <div className="faq-contact-box">
                    <h4>Não encontrou sua resposta?</h4>
                    <p>Entre em contato com nossa equipe de atendimento. Estamos aqui para ajudar!</p>
                    <Link href="/contact" className="primary-btn">
                      Fale Conosco
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Newsletter />
      <Footer />
    </>
  );
}

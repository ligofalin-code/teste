import { motion } from "motion/react";
import { 
  CheckCircle2, 
  Hammer, 
  Package, 
  Gift, 
  ShieldCheck, 
  Star, 
  MessageCircle, 
  Mail,
  ChevronDown,
  Clock,
  Zap
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden pb-24 md:pb-0">
      {/* Hero Section */}
      <header className="bg-slate-900 text-white py-12 md:py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <span className="inline-block bg-amber-500 text-slate-900 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold mb-6 uppercase tracking-wider">
            Exclusivo para quem deseja ganhar uma renda extra criativa e lucrativa em casa.…
          </span>
          <h1 className="text-3xl md:text-6xl font-bold mb-6 leading-tight">
            Aprenda a transformar pallets descartados em móveis modernos que VENDEM fácil.🔨
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 font-regular">
            – Descubra como iniciar um negócio de baixo custo e gerar renda extra imediata, com móveis que tem ALTA demanda.
          </p>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 w-full md:w-auto bg-green-500 hover:bg-green-600 text-white text-xl md:text-2xl font-bold py-5 px-10 rounded-xl shadow-2xl shadow-green-500/20 transition-all flex items-center justify-center mx-auto gap-3"
          >
            Quero adquirir agora!
            <Zap className="w-6 h-6 fill-current" />
          </motion.button>
        </motion.div>
      </header>

      {/* O que é */}
      <section className="py-12 md:py-20 px-4 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900 flex items-center gap-2">
              O que é o Pallets Lucrativos?🔨
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-6">
              É um guia completo e direto ao ponto que te ensina como reutilizar pallets de madeira para criar móveis e decorações incríveis, e que tem alta procura, trabalhando com ferramentas simples em um pequeno espaço da sua casa.
            </p>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 md:p-6 rounded-r-lg">
              <h3 className="font-bold text-amber-900 mb-3 text-sm md:text-base">Alguns tipos de móveis que você irá aprender:</h3>
              <p className="text-xs md:text-sm text-amber-800 leading-relaxed">
                Adegas, mesas de centro, espreguiçadeiras, cadeiras, banquetas, camas, cabeceiras de cama, criado-mudo, bancadas de cozinha, canteiros verticais para plantas, floreiras de chão, hortas verticais, sofás rústicos, poltronas, estantes, prateleiras, racks para TV, aparadores, mesas de jantar, mesas laterais, suportes para bicicletas, painéis decorativos, divisórias de ambientes, sapateiras, guarda-roupas simples, cômodas, baús para armazenamento, bancos com encosto, nichos decorativos, armários suspensos, cabideiros de parede, suportes para vasos, escrivaninhas, home offices, bares de pallet, ilhas para cozinha, estruturas de pergolado, suportes para ferramentas, camas pet, brinquedotecas, casinhas de cachorro, cercas decorativas, organizadores de garagem, mesas dobráveis, suportes para churrasqueira e muito mais...
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl aspect-video md:aspect-auto"
          >
            <img 
              src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=2070&auto=format&fit=crop" 
              alt="Móveis de Pallet" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Indicado para quem */}
      <section className="bg-slate-100 py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center text-slate-900">
            Esse material é indicado para quem?
          </h2>
          <div className="grid gap-3 md:gap-4">
            {[
              "Se você quer uma renda extra ou viver do seu próprio negócio, esse material é para você!",
              "Quem quer aprender algo novo, criativo e lucrativo, mesmo sem experiência anterior.",
              "Quem já trabalha com artesanato ou marcenaria e quer agregar um novo produto ao portfólio.",
              "Estão cansados de depender apenas de um salário fixo e querem ter mais liberdade financeira.",
              "Quem gosta de reutilizar materiais e acredita em um negócio sustentável e criativo."
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-4 md:p-5 rounded-xl shadow-sm border border-slate-200 flex items-start gap-3 md:gap-4"
              >
                <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-green-500 shrink-0 mt-0.5" />
                <p className="text-sm md:text-base text-slate-700 font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="py-12 md:py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4 px-2">
            SOMENTE HOJE! VOCÊ RECEBERÁ TODOS ESSES MATERIAIS BÔNUS JUNTO COM O PRINCIPAL:🎁
          </h2>
          <div className="h-1.5 w-16 md:w-24 bg-amber-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { title: "165 Ideias de Projetos", desc: "Para você nunca mais ficar sem ideias na hora de produzir." },
            { title: "20 Truques Secretos da Marcenaria", desc: "Descubra técnicas práticas que os marceneiros profissionais usam no dia a dia." },
            { title: "Planilha de Lucro Fácil", desc: "Organize seus custos, calcule o preço ideal de venda e visualize seu lucro com facilidade." },
            { title: "Como Atrair Clientes", desc: "Aprenda usar o Marketplace, chamar atenção com boas fotos e atrair clientes para o WhatsApp." },
            { title: "Projeto para áreas rurais", desc: "Aprenda fazer um galpão para galinhas com alta demanda por donos de chácaras e fazendas." },
            { title: "Tutorial de ferramentas", desc: "Você vai aprender a manusear de forma segura cada ferramenta da carpintaria." },
            { title: "Caixas De MDF", desc: "Assim como o pallet, o MDF é uma ótima escolha para aumentar ainda mais seus lucros." },
            { title: "Pallets de Graça", desc: "Nesse material iremos te revelar os melhores comércios que disponibilizam pallets de graça" }
          ].map((bonus, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center text-center"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Gift className="w-5 h-5 md:w-6 md:h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2 text-sm md:text-base">{bonus.title}</h3>
              <p className="text-xs md:text-sm text-slate-600">{bonus.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tópicos */}
      <section className="bg-slate-900 text-white py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">alguns tópicos:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 md:gap-y-6">
            {[
              "Onde conseguir pallets de graça",
              "Como desmontar e tratar a madeira corretamente",
              "Ferramentas essenciais e baratas para começar",
              "Passo a passo de móveis fáceis e que vendem rápido",
              "Técnicas de pintura rústica e acabamento",
              "Como precificar e calcular seu lucro",
              "Como vender pelo Facebook Marketplace e Instagram",
              "Estratégias para atrair clientes locais",
              "Dicas para transformar o hobby em negócio",
              "Como criar uma marca artesanal lucrativa"
            ].map((topic, i) => (
              <div key={i} className="flex items-center gap-3 border-b border-white/10 pb-3 md:pb-4">
                <Hammer className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0" />
                <span className="text-sm md:text-base font-medium">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto border-2 md:border-4 border-slate-900 rounded-3xl p-6 md:p-12 text-center shadow-2xl relative">
          <div className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 md:px-8 py-1.5 md:py-2 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-sm">
            ACESSO COMPLETO
          </div>
          
          <div className="space-y-3 md:space-y-4 mb-8 md:mb-10 text-left max-w-md mx-auto">
            {[
              "✅ Vídeo Aulas + 9 E-books INCLUSOS",
              "✅ Acesso Vitalício",
              "✅ Recebe IMEDIATAMENTE",
              "✅ Suporte pelo Whatsapp",
              "✅ Material surpresa na área de membros"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 md:gap-3 text-sm md:text-lg font-medium">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-500 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mb-6 md:mb-8">
            <p className="text-slate-400 line-through text-lg md:text-xl">de R$ 89,90</p>
            <p className="text-xl md:text-2xl font-bold text-slate-600 mt-1 md:mt-2">HOJE por Apenas</p>
            <p className="text-5xl md:text-7xl font-bold text-green-600 my-3 md:my-4">R$27,00</p>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-green-500 hover:bg-green-600 text-white text-lg md:text-2xl font-bold py-5 md:py-6 px-4 md:px-8 rounded-2xl shadow-xl shadow-green-500/30 transition-all mb-6"
          >
            SIM, QUERO COMPRAR AGORA!
          </motion.button>
          
          <p className="text-red-600 text-sm md:text-base font-bold flex items-center justify-center gap-2 animate-pulse">
            <Clock className="w-4 h-4 md:w-5 md:h-5" />
            ATENÇÃO: As vagas estão acabando!!!
          </p>
          <p className="text-slate-500 mt-4 font-bold uppercase text-[10px] md:text-sm">
            APROVEITE AGORA: Você NÃO vai encontrar esse preço depois!
          </p>
        </div>
      </section>

      {/* Vantagens */}
      <section className="bg-slate-50 py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">Vantagens em ter este material:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {[
              "Acesso 100% online e vitalício",
              "Com apenas uma venda, já recupera o investimento.",
              "Com ferramentas simples simples como serrote, martelo e pregos já pode começar!",
              "Baixo investimento, grande retorno!"
            ].map((item, i) => (
              <div key={i} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3 md:gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 md:w-5 md:h-5 text-green-600 fill-current" />
                </div>
                <p className="text-sm md:text-base font-bold text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recapitulando */}
      <section className="py-12 md:py-20 px-4 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12">recapitulando: O que você vai aprender no pallets lucrativos:</h2>
        <div className="grid gap-4 md:gap-6">
          {[
            { title: "Você vai aprender do zero", desc: "a transformar pallets em dinheiro" },
            { title: "Vai receber um guia simples", desc: "prático e direto ao ponto" },
            { title: "Com bônus exclusivos", desc: "que facilitam ainda mais sua jornada" },
            { title: "vai poder começar ainda hoje", desc: "por apenas R$24,90" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border-2 border-dashed border-slate-300">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1 uppercase">{item.title}</h3>
              <p className="text-sm md:text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Garantia */}
      <section className="py-16 md:py-20 px-4 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <ShieldCheck className="w-16 h-16 md:w-24 md:h-24 text-amber-500 mx-auto mb-6 md:mb-8" />
          <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">Garantia incondicional de até 07 dias!</h2>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
            Se por qualquer motivo o nosso manual não atender suas expectativas nós devolvemos 100% do dinheiro investido!
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 md:mb-16 text-center uppercase tracking-tight">QUEM FEZ O PEDIDO DO SEU MATERIAL, APROVOU!</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { text: "Achei que seria difícil, mas com esse guia consegui fazer minha primeira peça, uma adega e já vendi!", name: "Claudio Rocha", loc: "Coxim - MS" },
              { text: "Comecei com uma parafusadeira velha e já tô vendendo bancos de pallet toda semana!", name: "Francisco Ribeiro", loc: "Sinop - MT" },
              { text: "Material top, direto, sem enrolação. Excelente pra quem quer renda extra com o que tem em casa.", name: "Lucas Amaral", loc: "Campo Largo - PR" }
            ].map((test, i) => (
              <div key={i} className="bg-slate-50 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 flex flex-col h-full">
                <div className="flex gap-1 mb-4 md:mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 md:w-4 md:h-4 text-amber-500 fill-current" />)}
                </div>
                <p className="text-sm md:text-base text-slate-700 italic mb-6 md:mb-8 flex-grow">"{test.text}"</p>
                <div className="border-t border-slate-200 pt-4 md:pt-6">
                  <p className="font-bold text-slate-900 text-sm md:text-base">{test.name}</p>
                  <p className="text-xs md:text-sm text-slate-500">{test.loc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 md:mt-20 text-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white text-lg md:text-2xl font-bold py-5 md:py-6 px-8 md:px-12 rounded-2xl shadow-2xl shadow-green-500/30 transition-all inline-flex items-center justify-center gap-3"
            >
              SIM, COMPRAR COM TOTAL SEGURANÇA!
              <ShieldCheck className="w-5 h-5 md:w-6 md:h-6" />
            </motion.button>
            <div className="mt-8 flex flex-col items-center gap-3 md:gap-4">
              <p className="text-slate-600 font-bold uppercase text-[10px] md:text-sm tracking-widest">Avaliação dos nossos alunos na plataforma:</p>
              <div className="flex items-center gap-2 bg-slate-100 px-5 md:px-6 py-2 md:py-3 rounded-full">
                <div className="flex">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-amber-500 fill-current" />)}
                </div>
                <span className="font-bold text-slate-900 text-sm md:text-base">4.9/5.0</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-20 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center">dúvidas frequentes:</h2>
          <div className="space-y-3 md:space-y-4">
            {[
              { 
                q: "O livro é físico ou digital?", 
                a: "O nosso material é DIGITAL, em formato PDF! Você pode ler a qualquer momento e em qualquer lugar, no seu celular ou computador (impressão do material disponível para os leitores)" 
              },
              { q: "Como tenho acesso e qual o prazo para receber o material?", a: "O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail com todos os dados de acesso à nossa área de membros exclusiva." },
              { q: "Porque o livro é cobrado e não de graça?", a: "O valor cobrado serve para cobrir os custos de produção, manutenção da plataforma e suporte especializado, garantindo que você receba o melhor conteúdo possível." },
              { q: "Posso imprimir?", a: "Sim! O material está em formato PDF e é totalmente otimizado para impressão caso você prefira ler no papel." },
              { q: "Vocês enviam livro físico?", a: "Não, o material é 100% digital para que você possa começar seus projetos ainda hoje sem esperar por frete." },
              { q: "Vou ter quanto tempo de acesso?", a: "O seu acesso é vitalício! Você paga uma única vez e o material será seu para sempre." }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-xl md:rounded-2xl border border-slate-200 overflow-hidden">
                <button 
                  onClick={() => toggleFaq(i)}
                  className="w-full p-5 md:p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-sm md:text-base">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="p-5 md:p-6 pt-0 text-slate-600 text-sm md:text-base border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 md:py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold mb-4">Ainda tem dúvidas? Fale conosco.</h2>
          <p className="text-sm md:text-base text-slate-400 mb-6 md:mb-8">Fique a vontade, entre em contato com o nosso suporte no e-mail abaixo!</p>
          <a 
            href="mailto:emporiodigitalshop@gmail.com" 
            className="inline-flex items-center gap-2 md:gap-3 text-lg md:text-xl font-bold text-amber-500 hover:text-amber-400 transition-colors break-all md:break-normal px-4"
          >
            <Mail className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
            emporiodigitalshop@gmail.com
          </a>
          <div className="mt-12 md:mt-16 pt-8 border-t border-white/10 text-slate-500 text-[10px] md:text-sm">
            <p>&copy; {new Date().getFullYear()} Pallets Lucrativos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-200 md:hidden z-50">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="w-full bg-green-500 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5 fill-current" />
          QUERO COMPRAR AGORA!
        </motion.button>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Gift, Shield, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const scrollToOffer = () => {
    const element = document.getElementById("offer-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-orange-50 to-red-50 pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl font-black text-gray-900 leading-tight">
                  O Código 15D
                </h1>
                <p className="text-2xl sm:text-3xl font-bold text-red-600">
                  Elimine Até 7kg em Apenas 15 Dias
                </p>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                O único método cientificamente validado que força seu corpo a queimar gordura 24h por dia, <span className="font-bold">sem passar fome</span> e <span className="font-bold">sem dietas malucas</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={scrollToOffer}
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg h-14 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Quero Minha Transformação
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-green-600" />
                <span>Garantia de 15 dias | Devolução 100% do dinheiro</span>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform">
                <div className="bg-white rounded-lg p-6 text-center">
                  <div className="text-6xl font-black text-red-600 mb-2">7kg</div>
                  <p className="text-xl font-bold text-gray-900">em 15 dias</p>
                  <p className="text-sm text-gray-600 mt-2">Sem fome, sem dietas malucas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema e Agitação */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-8 text-center">
            Você Está Cansado(a) de Tentar e Falhar?
          </h2>

          <div className="space-y-6 mb-12">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-red-100">
                  <span className="text-red-600 font-bold">✗</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Dietas Restritivas</h3>
                <p className="text-gray-600">Que te deixam de mau humor, com fome o tempo todo e sem energia.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-red-100">
                  <span className="text-red-600 font-bold">✗</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Exercícios Monótonos</h3>
                <p className="text-gray-600">Horas de academia que não trazem resultados visíveis.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-red-100">
                  <span className="text-red-600 font-bold">✗</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">O Efeito Sanfona</h3>
                <p className="text-gray-600">Que te faz engordar tudo de volta em poucas semanas.</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded">
            <p className="text-lg text-gray-900">
              <span className="font-bold">A verdade é:</span> O problema não é sua força de vontade, mas sim o <span className="text-red-600 font-bold">método ultrapassado</span> que você usou. Seu corpo está em um <span className="text-red-600 font-bold">Bloqueio Metabólico</span>, e nenhuma dieta tradicional consegue quebrá-lo em tempo recorde.
            </p>
          </div>
        </div>
      </section>

      {/* Solução */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-4 text-center">
            Apresentamos: O Código 15D
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            A <span className="font-bold">reprogramação metabólica</span> que força seu corpo a usar a gordura acumulada como principal fonte de energia.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Alimentação Estratégica",
                desc: "As combinações secretas de alimentos que ativam o 'Modo Turbo' de queima de gordura.",
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Ativação de Queima Rápida",
                desc: "Rotinas de 10 minutos que mantêm seu metabolismo acelerado 24h.",
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Mentalidade de Vencedor",
                desc: "Técnicas de mindset para garantir resultados permanentes.",
              },
            ].map((pillar, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-red-600 mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-gray-600">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-16 text-center">
            Veja Quem Já Destravou o Metabolismo
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Maria C.",
                age: "34 anos",
                weight: "6,5kg",
                quote: "Eu estava cética, mas em 15 dias perdi 6,5kg! O melhor é que não senti fome e minha energia disparou.",
              },
              {
                name: "João P.",
                age: "41 anos",
                weight: "5kg",
                quote: "Sempre achei que emagrecer rápido era impossível. Com o Código 15D, recuperei a confiança para ir à praia.",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border border-red-100">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.age}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black text-red-600">{testimonial.weight}</p>
                    <p className="text-xs text-gray-600">em 15 dias</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detalhamento */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-12 text-center">
            O Que Você Receberá
          </h2>

          <div className="space-y-4">
            {[
              "Plano Alimentar de 15 Dias com combinações secretas",
              "Lista de Compras Inteligente para economizar tempo",
              "Rotina de Exercícios de 10 Minutos (sem equipamento)",
              "Guia de Mentalidade para blindar sua mente",
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 bg-white p-6 rounded-lg shadow-sm">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-4 text-center">
            Mas Espere! 3 Bônus Exclusivos
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            De presente para garantir seu sucesso
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Receitas Detox de 5 Minutos",
                value: "R$ 37,00",
                desc: "E-book com receitas práticas que potencializam a desintoxicação.",
              },
              {
                title: "Guia de Manutenção Pós-15 Dias",
                value: "R$ 47,00",
                desc: "Evite o efeito sanfona com o Princípio 80/20.",
              },
              {
                title: "Grupo VIP no Telegram",
                value: "Inestimável",
                desc: "Comunidade exclusiva para motivação e suporte diário.",
              },
            ].map((bonus, idx) => (
              <div key={idx} className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border-2 border-red-200 text-center">
                <Gift className="w-8 h-8 text-red-600 mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{bonus.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{bonus.desc}</p>
                <p className="text-lg font-bold text-red-600">{bonus.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Oferta */}
      <section id="offer-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-black mb-6">Tudo Isso Por Um Preço Irrisório!</h2>

          <div className="bg-white/10 backdrop-blur rounded-xl p-8 mb-8 border border-white/20">
            <p className="text-lg mb-4">Valor Real (E-book + Bônus):</p>
            <p className="text-5xl font-black line-through opacity-50 mb-4">R$ 197,00</p>
            <p className="text-2xl mb-6">Hoje, você paga apenas:</p>
            <div className="text-7xl font-black mb-2">R$ 47,00</div>
            <p className="text-lg opacity-90">Economia de 76%!</p>
          </div>

          {/* Contador */}
          <div className="bg-white/20 backdrop-blur rounded-lg p-6 mb-8 border border-white/30">
            <p className="text-lg mb-2">⏱️ Oferta Relâmpago Termina Em:</p>
            <p className="text-5xl font-black font-mono">{formatTime(timeLeft)}</p>
            <p className="text-sm mt-2 opacity-90">Restam apenas 50 cópias neste preço!</p>
          </div>

          <Button
            size="lg"
            className="bg-white text-red-600 hover:bg-gray-100 font-black text-xl h-16 px-12 rounded-lg shadow-2xl w-full sm:w-auto"
          >
            SIM! QUERO ACESSAR AGORA POR R$ 47,00
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </section>

      {/* Garantia */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Garantia Incondicional de 15 Dias
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Temos tanta certeza da eficácia do <span className="font-bold">Código 15D</span> que oferecemos uma garantia de 15 dias. Se não estiver satisfeito(a), devolvemos <span className="font-bold">100% do seu dinheiro</span>. Você não tem nada a perder, exceto os quilos indesejados.
          </p>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-black mb-6">Não Adie Mais Sua Felicidade</h2>
          <p className="text-xl mb-8 opacity-90">
            A decisão de mudar é sua, mas a fórmula para o sucesso está aqui.
          </p>
          <Button
            onClick={scrollToOffer}
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white font-black text-lg h-16 px-12 rounded-lg shadow-2xl"
          >
            QUERO MEU CÓDIGO 15D AGORA!
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">O Código 15D</h3>
              <p className="text-sm">Transforme seu corpo em 15 dias com o método que funciona.</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Links Rápidos</h3>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white">Contato</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Suporte</h3>
              <p className="text-sm">Email: suporte@codigo15d.com</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>© 2025 O Código 15D. Todos os direitos reservados.</p>
            <p className="mt-2 text-xs">Disclaimer: Este produto não substitui o acompanhamento médico. Consulte um profissional de saúde.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

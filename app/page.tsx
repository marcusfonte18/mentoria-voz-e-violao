// app/page.tsx
"use client";

import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="bg-white text-gray-800 overflow-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-bold"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Mentoria Voz e Violão
        </motion.h1>

        <motion.p
          className="mt-4 text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Aprenda com a{" "}
          <span className="font-semibold">
            mentoria exclusiva de Giulia Araújo
          </span>{" "}
          e transforme sua paixão em habilidade.
        </motion.p>

        <motion.a
          href="#cta"
          className="mt-8 inline-block px-8 py-4 bg-yellow-400 text-black font-semibold rounded-xl hover:bg-yellow-500 transition"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Quero me inscrever agora
        </motion.a>
      </section>

      {/* Sobre o curso */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-8"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Sobre o curso
        </motion.h2>
        <motion.p
          className="text-lg leading-relaxed text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Este curso foi criado para iniciantes que desejam tocar violão de
          forma prática e divertida. Você aprenderá desde os primeiros acordes
          até tocar músicas completas em apenas 8 semanas.
        </motion.p>
      </section>

      {/* Transformações e benefícios */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Transformações e benefícios
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Toque suas primeiras músicas em poucas semanas",
            "Aprenda de forma prática sem teoria complicada",
            "Tenha confiança para tocar em rodas de amigos",
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white rounded-2xl shadow text-center"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <p className="text-lg">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3 etapas */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Como funciona em 3 etapas
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Aulas online e gravadas",
            "Prática semanal com exercícios",
            "Suporte direto da mentoria",
          ].map((etapa, i) => (
            <motion.div
              key={i}
              className="p-6 border rounded-xl text-center"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <h3 className="text-2xl font-semibold mb-4">Etapa {i + 1}</h3>
              <p>{etapa}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bônus */}
      <section className="bg-purple-50 py-16 px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Bônus exclusivos
        </motion.h2>
        <motion.ul
          className="max-w-3xl mx-auto space-y-4 text-lg list-disc list-inside"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <li>E-book com cifras das músicas mais pedidas</li>
          <li>Acesso ao grupo exclusivo de alunos</li>
          <li>Playlist com treinos práticos semanais</li>
        </motion.ul>
      </section>

      {/* Oferta */}
      <section className="max-w-3xl mx-auto py-16 px-6 text-center">
        <motion.h2
          className="text-3xl font-bold mb-6"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          Quanto custaria?
        </motion.h2>
        <motion.p
          className="text-lg mb-4"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.2 }}
        >
          Uma mentoria individual custaria facilmente{" "}
          <span className="line-through">R$ 1.497</span>
        </motion.p>
        <motion.h3
          className="text-4xl font-bold text-indigo-600"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.4 }}
        >
          Hoje por apenas R$ 297
        </motion.h3>
        <p className="mt-2 text-sm text-gray-600">ou 12x de R$ 29,70</p>
      </section>

      {/* Prova social */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          O que dizem os alunos
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              nome: "Lucas",
              depoimento:
                "Nunca pensei que em 2 meses estaria tocando minhas músicas favoritas.",
            },
            {
              nome: "Mariana",
              depoimento:
                "O método da Giulia é simples e direto. Super recomendo!",
            },
            {
              nome: "André",
              depoimento:
                "Finalmente consegui aprender violão depois de várias tentativas frustradas.",
            },
          ].map((aluno, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white rounded-2xl shadow"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <p className="italic">"{aluno.depoimento}"</p>
              <p className="mt-4 font-semibold">- {aluno.nome}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Garantia */}
      <section className="max-w-3xl mx-auto py-16 px-6 text-center">
        <motion.h2
          className="text-3xl font-bold mb-6"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          Garantia incondicional de 7 dias
        </motion.h2>
        <motion.p
          className="text-lg"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.2 }}
        >
          Se dentro de 7 dias você sentir que o curso não é para você, basta
          solicitar o reembolso.
          <br />
          Seu investimento será devolvido sem burocracia.
        </motion.p>
      </section>

      {/* FAQ */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Perguntas frequentes
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              id: 1,
              q: "Preciso ter violão em casa?",
              a: "Sim, você precisa de um violão para praticar junto com as aulas.",
            },
            {
              id: 2,
              q: "Por quanto tempo tenho acesso?",
              a: "Você terá acesso vitalício ao curso e às atualizações.",
            },
            {
              id: 3,
              q: "E se eu for completamente iniciante?",
              a: "O curso foi feito especialmente para quem nunca tocou antes.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <h3 className="font-semibold text-xl">{item.q}</h3>
              <p className="text-gray-700 mt-2">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section
        id="cta"
        className="py-20 text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
      >
        <motion.h2
          className="text-4xl font-bold"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          Pronto para transformar seu sonho em realidade?
        </motion.h2>
        <motion.a
          href="#"
          className="mt-8 inline-block px-10 py-4 bg-yellow-400 text-black font-bold text-lg rounded-xl hover:bg-yellow-500 transition"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ delay: 0.3 }}
        >
          Quero garantir minha vaga agora
        </motion.a>
      </section>
    </main>
  );
}

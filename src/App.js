import React, { useState } from "react";

function App() {
  const [messages, setMessages] = useState([
    { text: "✨ Acredite em você! Tudo é possível. ✨", fromUser: false },
  ]);
  const [input, setInput] = useState("");

  const handleNewChat = () => {
    setMessages([]); // limpa o histórico
  };

  const handleSend = () => {
    if (input.trim() === "") return;

    const newMessage = { text: input, fromUser: true };
    setMessages([...messages, newMessage]);

    // Resposta automática com frase positiva
    setTimeout(() => {
      const responses = [
        "🌻 Você é capaz de realizar tudo que sonhar.",
        "💫 A energia que você transmite volta pra você!",
        "🌈 Gratidão transforma tudo.",
        "🔥 Continue, o universo está conspirando ao seu favor!",
        "🌸 Tudo acontece no tempo certo, confie."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages((prev) => [...prev, { text: randomResponse, fromUser: false }]);
    }, 1000);

    setInput("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-pink-500 to-orange-400 p-4">
      <div className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-2xl p-6 w-full max-w-lg flex flex-col h-[85vh] sm:h-[80vh] md:h-[75vh]">
        
        {/* Cabeçalho com botão de novo chat */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-white text-2xl font-bold">✨ Chat da Positividade ✨</h1>
          <button
            onClick={handleNewChat}
            className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-xl transition-all"
          >
            Novo Chat
          </button>
        </div>

        {/* Área de mensagens */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 px-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl max-w-[80%] animate-fadeIn ${
                msg.fromUser
                  ? "ml-auto bg-pink-500 text-white"
                  : "mr-auto bg-white/40 text-gray-900 backdrop-blur-sm"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Campo de digitação */}
        <div className="flex flex-col sm:flex-row items-center gap-2 mt-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 p-3 rounded-xl bg-white/40 border border-white/30 text-gray-800 placeholder-gray-600 focus:outline-none w-full sm:w-auto"
            placeholder="Escreva algo positivo..."
          />
          <button
            onClick={handleSend}
            className="bg-white/30 hover:bg-white/50 hover:animate-glow text-white font-semibold px-4 py-2 rounded-xl backdrop-blur-lg transition-all w-full sm:w-auto"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

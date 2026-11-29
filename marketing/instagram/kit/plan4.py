# Semana 4 (30/11–06/12/2026): calendário e legendas. Mídias em https://acenai.com.br/instagram/sem4/
A="#acenai #cardapiodigital #restaurante #donoderestaurante #qrcode"
B="#acenai #bar #garcom #atendimento #gastronomia"
C="#acenai #restaurantes #foodservice #cardapiodigital #empreendedorismo"
L="\n\n"
P=[
("y1","2026-11-30T08:40:00","STORY",["y1.jpg"],""),
("q1","2026-11-30T11:00:00","REEL",["q1.mp4"],"Novidade no Acenai: o cliente agora também pede pela mesa 🍲"+L+"Pelo mesmo QR Code, ele abre o cardápio, escolhe, monta a sacola e envia o pedido direto pra cozinha. Sem baixar app."+L+"Cardápio digital com pedido, em todos os planos."+L+"👉 Peça sua demonstração pelo link na bio"+L+A),
("x1","2026-11-30T13:00:00","POST",["x1-1.jpg","x1-2.jpg","x1-3.jpg","x1-4.jpg","x1-5.jpg"],"Chegou o cardápio digital com pedido pela mesa 🍲"+L+"1️⃣ O cliente escolhe no cardápio, com fotos e preços\n2️⃣ Envia o pedido pelo celular, sem baixar app\n3️⃣ O pedido chega na central (e, se quiser, sai impresso na cozinha)\n4️⃣ O cliente acompanha: recebido, em preparo, pronto"+L+"Arrasta pro lado pra ver as telas. Em todos os planos."+L+"👉 Link na bio"+L+C),
("q2","2026-11-30T19:00:00","REEL",["q2.mp4"],"POV: você é a cozinha 👨‍🍳"+L+"O pedido sai da mesa pelo QR Code, aparece na central na hora e, se você quiser, a comanda sai impressa na cozinha (impressora Bluetooth opcional)."+L+"Ninguém precisou anotar. 📝"+L+"👉 Peça sua demonstração pelo link na bio"+L+B),
("y2","2026-12-02T09:00:00","STORY",["y2.jpg"],""),
("q3","2026-12-02T11:30:00","REEL",["q3.mp4"],"\"Será que a cozinha recebeu meu pedido?\" 🤔"+L+"No Acenai, o cliente acompanha pela página da mesa: recebido, em preparo e pronto. E o garçom leva até a mesa. 🍲"+L+"Comenta aqui: seu cliente costuma perguntar do pedido? 👇"+L+A),
("x2","2026-12-02T12:30:00","POST",["x2.jpg"],"O garçom continua levando o prato. Só não precisa anotar. 📝"+L+"Com o cardápio digital do Acenai, o pedido sai da mesa pelo QR Code e chega na central e na cozinha. O atendimento continua com a sua equipe."+L+"👉 Link na bio"+L+B),
("q4","2026-12-02T19:30:00","REEL",["q4.mp4"],"Com o Acenai, o garçom não precisa:"+L+"1️⃣ anotar o pedido 📝\n2️⃣ adivinhar quem chamou 🙋\n3️⃣ ir ao caixa saber quem pediu a conta 🧾"+L+"Mas continua levando o prato, com sorriso. 🙂"+L+"👉 Peça sua demonstração pelo link na bio"+L+C),
("y3","2026-12-04T08:30:00","STORY",["y3.jpg"],""),
("q5","2026-12-04T10:30:00","REEL",["q5.mp4"],"O garçom volta da cozinha… e três mesas chamaram. E agora? 😅"+L+"Uma olhada no pulso: a fila em ordem de chegada, com o tempo de cada mesa. Ele vai na mais antiga, e o cliente já vê \"garçom a caminho\"."+L+"⌚ Relógio opcional: R$ 597 ou 3x de R$ 199 sem juros, entregue instalado."+L+"👉 Link na bio"+L+B),
("x3","2026-12-04T17:00:00","POST",["x3-1.jpg","x3-2.jpg","x3-3.jpg"],"Seu cardápio, do seu jeito ✍️"+L+"• Categorias, itens e preços (foto é opcional)\n• Acabou um prato? Marca como indisponível\n• Quer conferir antes? Liga \"o caixa confirma cada pedido\""+L+"E se preferir, deixa os pedidos desligados e usa só a chamada do garçom."+L+"📌 Salva pra mostrar pro sócio."+L+A),
("q6","2026-12-04T18:30:00","REEL",["q6.mp4"],"Happy hour lotado 🍻"+L+"Chamada, pedido novo e pedido de conta: tudo chega na central em ordem, e o garçom vê no celular."+L+"Sextou com o salão sob controle. 😉"+L+"👉 Peça sua demonstração pelo link na bio"+L+B),
("y4","2026-12-06T10:00:00","STORY",["y4.jpg"],""),
("q7","2026-12-06T11:30:00","REEL",["q7.mp4"],"Almoço de 1 hora e o relógio correndo ⏱️"+L+"Com o Acenai, o cliente pede pelo cardápio assim que senta e pede a conta com um toque, pelo QR Code da mesa."+L+"Menos espera, mais almoço. 😉"+L+"👉 Link na bio"+L+C),
("x4","2026-12-06T16:00:00","POST",["x4-1.jpg","x4-2.jpg","x4-3.jpg"],"Uma página por mesa 📱"+L+"Pelo QR Code, o cliente chama o garçom, vê o cardápio, faz o pedido e pede a conta. Na central, você vê as contas abertas de cada mesa e, quando o cliente paga, é só fechar a conta para liberar a mesa."+L+"Planos a partir de R$ 99,90/mês + implantação de R$ 297."+L+"👉 Peça sua demonstração pelo link na bio"+L+A),
("q8","2026-12-06T18:00:00","REEL",["q8.mp4"],"Pergunta de dono: \"e se alguém fizer um pedido de brincadeira?\" 🤔"+L+"Liga a opção \"o caixa confirma cada pedido\": o pedido só vai pra cozinha depois do OK de alguém da equipe."+L+"Você decide como funciona na sua casa."+L+"Tem outra dúvida? Comenta aqui 👇"+L+C),
]
import json;json.dump(P,open('plan4.json','w'),ensure_ascii=False,indent=0)
for p in P: assert p[4].count('#')<=5,p[0]
print(len(P))

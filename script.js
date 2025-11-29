// DATOS DEL JUEGO
const gameData = {
    "Minas": [
      { "question": "¿Cómo se hacía llamar el grupo de amigas de Valeria Sala, Inés y Mía?", "answers": [{ "text": "Culisueltas" }, { "text": "Pistoleras" }, { "text": "Divinas", "correct": true }] },
      { "question": "¿Qué condición puso Julio cuando Salome y las amigas le cantaban 'que la muestre, que la muestre'?", "answers": [{ "text": "Me la puedo preparar?" }, { "text": "Que alguna se la coma después" }, { "text": "Que no lo jodan porque estaba de novio", "correct": true }] },
      { "question": "Cumple de Salome, fiesta de disfraces, Andy se llevo el premio gordo chapandose un mujeron. ¿De qué iba disfrazada?", "answers": [{ "text": "Dama antigua" }, { "text": "Spider woman" }, { "text": "Sirenita", "correct": true }] },
      { "question": "¿Cómo se llamaba el amor imposible de Alan en la secundaria?", "answers": [{ "text": "Florencia Fabiano" }, { "text": "Lali de handball" }, { "text": "Mariano Encina", "correct": true }] },
      { "question": "¿Qué hacíamos colectivamente como grupo cada vez que alguien traía minas a una juntada?", "answers": [{ "text": "Chamullarlas" }, { "text": "Boludearlas" }, { "text": "No hablarles y jugar al truco", "correct": true }] },
      { "question": "Una vez Nacho se enamoro de una amiga de Bigoti que era su vecina. Se le rompio el corazon cuando la encontro chapando con Fede M atras de una heladera. ¿Cómo se llamaba la hija de puta?", "answers": [{ "text": "Xime" }, { "text": "Gise" }, { "text": "Barbie", "correct": true }] },
      { "question": "Nombre y apellido de la primera mujer de Leo", "answers": [{ "text": "Lali Spanigiego" }, { "text": "Lali Garcia" }, { "text": "Milena Barrios", "correct": true }] },
      { "question": "¿Con que grito amedrentó el Zurdo a una mina en un boliche de Mar del Plata, para terminar chapandosela?", "answers": [{ "text": "A lo tuyoooo!" }, { "text": "Besoteee!" }, { "text": "El trentaiochoooo!!", "correct": true }] },
      { "question": "Una famosa anecdota indica que a Minutolo le gusta combinar el sexo con un alimento nutritivo. ¿Con cual?", "answers": [{ "text": "Fideos" }, { "text": "Ñoquis" }, { "text": "Pastel de papa", "correct": true }] },
      { "question": "¿Donde se conocieron Julio y Dani?", "answers": [{ "text": "Pacha" }, { "text": "Caix" }, { "text": "Facultad", "correct": true }] },
      { "question": "En 5to año corria el rumor de que Pucheta y varios mas se reventaban a una empleada del colegio, ¿a quien?", "answers": [{ "text": "Lucy de maestranza" }, { "text": "Larroque de Historia" }, { "text": "Alejandra la preceptora", "correct": true }] }
    ],
    "Salidas": [
      { "question": "¿Por que motivo echaron a Andy de un boliche en Mar del Plata?", "answers": [{ "text": "Vomitar en la barra" }, { "text": "Gritarle gorda a una gorda" }, { "text": "Desconectar la musica de todo el boliche garchando", "correct": true }] },
      { "question": "En una epoca jugabamos a la ronda de piñas. Una vez Agus Barletta no queria participar y cuando le insistieron se le fue la mano rompiendole el labio... ¿a quien?", "answers": [{ "text": "Nacho" }, { "text": "Agus" }, { "text": "Andy", "correct": true }] },
      { "question": "En una epoca, Agus recibio el mote de 'El Loquito'. ¿Qué hacia por aquel entonces para merecer ese apodo?", "answers": [{ "text": "Nada, se lo pusieron porque si" }, { "text": "Revoleaba piedras a los autos" }, { "text": "Le gritaba asquerosidades a las minas", "correct": true }] },
      { "question": "Una vez en Aldonza vino un novio de Valeria Sala a APURAR a Jojo... ¿por que razon?", "answers": [{ "text": "Se quiso chapar a Valeria en una fiesta" }, { "text": "Le intervino una foto con una verga enorme en photoshop" }, { "text": "Le tiro una birra encima", "correct": true }] },
      { "question": "¿Quien fue el que peor quebró en un casamiento?", "answers": [{ "text": "Nacho en el de Fede M" }, { "text": "Zurdo en el de Julio" }, { "text": "Nacho en el de Leo", "correct": true }] },
      { "question": "En Aldonza Edu se enojo muchisimo con un pibe amigo de alguno de nosotros, ¿que le habia hecho el pibe?", "answers": [{ "text": "Bardeo a Iorio" }, { "text": "Tenia saquito" }, { "text": "Tenia remera del orgullo gay", "correct": true }] },
      { "question": "¿Cómo se llamaba el bar sobre Juramento que tenia pool y dardos?", "answers": [{ "text": "Aldonza" }, { "text": "Pool de Juramento" }, { "text": "Wranglers", "correct": true }] },
      { "question": "¿Qué dijo Bruno cuando una vecina de Azul le recriminó que jugara a la pelota de madrugada?", "answers": [{ "text": "Metete adentro pelotuda!" }, { "text": "Pense que no habiamos nadie!" }, { "text": "Aguante River hija de puta!", "correct": true }] },
      { "question": "Una vez un amigo de Bruno recibio una trompada de Nacho en un taxi por ganarse una mina que Nacho creia le correspondia, ¿quién era el amigo en cuestión?", "answers": [{ "text": "Billy de la facu" }, { "text": "Bruno Gugliano" }, { "text": "Bichi", "correct": true }] },
      { "question": "¿Cómo se llamaba el remisero que nos llevaba a todos lados aquel verano en lo de Julio en Mar del Plata?", "answers": [{ "text": "El loco Marley" }, { "text": "El tio Guille" }, { "text": "El tio Rulo", "correct": true }] },
      { "question": "Una noche en Mar del Plata, Nacho y Andy dicen haber visto a un jugadores de River consumiendo en un baño, y Alan dice haber fumado con otro. ¿De quienes se trata?", "answers": [{ "text": "Montenegro y Ahumada" }, { "text": "Almeyda y Saviola" }, { "text": "Lussenhof y Ahumada", "correct": true }] },
      { "question": "¿Cómo se llamaba el bar gay falopa friendy que frecuentábamos en una epoca antes de ir al Salon Pueyrredon?", "answers": [{ "text": "El Polaco" }, { "text": "Kim Novak" }, { "text": "Diablillo", "correct": true }] },
      { "question": "En las épocas del Kiosco, coincidimos con un personaje amigo de Fede Martucci que recibió un apodo luego de contar su práctica preferida con prostitutas. ¿Cual era?", "answers": [{ "text": "Rey del Pesebre" }, { "text": "Patita al Hombro" }, { "text": "Matador Anal", "correct": true }] },
      { "question": "En una fiesta de San Patricio, Fede Sala terminó en el hospital. ¿Por que?", "answers": [{ "text": "Coma alcoholico" }, { "text": "Fajado por boludo" }, { "text": "Resbalo y cayo al rio", "correct": true }] }
    ],
    "Infancia": [
      { "question": "¿Con que apodo bautizamos al tipo que vendia juegos en el local 'Multisoft' de la galeria de Echeverria?", "answers": [{ "text": "El loco Mario" }, { "text": "Narigueta" }, { "text": "El Gordo Trolo", "correct": true }] },
      { "question": "¿En que jueguito online se conocieron Julio y el clan con Leo y Santi Internet?", "answers": [{ "text": "Warcraft" }, { "text": "Starcraft" }, { "text": "LOL", "correct": true }] },
      { "question": "¿Cual era el apodo del adulto que estaba siempre entre todos los niños organizando partidos en el Club Ciudad?", "answers": [{ "text": "Matute" }, { "text": "Gordo Trolo" }, { "text": "Córdoba", "correct": true }] },
      { "question": "¿Cual era el apodo que se gano Pablo Devoto por leer mal una palabra?", "answers": [{ "text": "Palucho" }, { "text": "Aguas" }, { "text": "Boludo", "correct": true }] },
      { "question": "¿Qué gritaba Hugo de gimnasia para indicar la finalizacion de un partido de futbol?", "answers": [{ "text": "Lisssssto!" }, { "text": "Tiempoooo!" }, { "text": "Bastaaaa!", "correct": true }] },
      { "question": "Un fuerte rumor decia que un ex compañero de primaria murio atropellado por un tren, ¿quien era?", "answers": [{ "text": "Gonzalo Meroño" }, { "text": "Jon Medina" }, { "text": "Federico Borio", "correct": true }] },
      { "question": "Valia la pena ir a un partido de handball femenino para ver como le rebotaban las tetas... ¿a quien?", "answers": [{ "text": "Lala" }, { "text": "Lula" }, { "text": "Lali", "correct": true }] },
      { "question": "Una vez Gali revento a Santos y todo quedo grabado en audio mientras jugaban a que juego?", "answers": [{ "text": "Super Mario" }, { "text": "X-Men" }, { "text": "Fifa", "correct": true }] }
    ],
    "Otros": [
      { "question": "¿De que equipo de La Liga iba vestido el famoso Gordobol?", "answers": [{ "text": "Valencia" }, { "text": "Sevilla" }, { "text": "Madrid", "correct": true }] },
      { "question": "En un reñido partido de Gordobol, empatabamos 2-2 y a Julio le hicieron un gol insolito, ¿por que?", "answers": [{ "text": "Se quedo dormido" }, { "text": "Abandono el arco para ir a tomar agua" }, { "text": "Estaba meando en un arbol", "correct": true }] },
      { "question": "En un partido de Fifa en el que perdieron inexplicablemente sobre la hora, Alan se enojo con Nacho. ¿Por que?", "answers": [{ "text": "Se hizo un gol en contra" }, { "text": "Se quedo dormido" }, { "text": "Estaba dando traguitos", "correct": true }] },
      { "question": "Gordobol tuvo un dia dificil contra un equipo de pibes, y en particular habia uno que hizo mil goles y tenia que apodo en su remera?", "answers": [{ "text": "Fantasma" }, { "text": "Matador" }, { "text": "Pulga", "correct": true }] },
      { "question": "Antes de Brunio, el Ojo Estrabico tenia un tema patriotico que era de los preferidos del publico, y hacia enloquecer al cantante. ¿Qué tema trataba?", "answers": [{ "text": "Malvinas" }, { "text": "Batalla de San Lorenzo" }, { "text": "Himno Nacional", "correct": true }] },
      { "question": "Una sola vez en la vida nos juntamos en Santa Fe a ver una final de tenis de Del Potro. ¿Qué le paso a la Torre en ese partido?", "answers": [{ "text": "Gano con contundencia" }, { "text": "Se fue corriendo al baño y abandono" }, { "text": "Se desmayo por el calor", "correct": true }] }
    ]
  };
  
  // ESTADO DEL JUEGO
  const game = {
    players: [],
    currentPlayerIndex: 0,
    availableQuestions: {},
    totalQuestionsAnswered: 0,
    totalQuestions: 0,
    scores: {},
  
    // Mostrar pantalla de setup de jugadores
    showPlayerSetup() {
      this.hideAllScreens();
      document.getElementById('player-setup-screen').classList.add('active');
    },
  
    // Agregar input de jugador
    addPlayerInput() {
      const container = document.getElementById('player-inputs');
      const inputs = container.querySelectorAll('.player-input');
      
      if (inputs.length >= 8) {
        alert('Máximo 8 jugadores!');
        return;
      }
  
      const newInput = document.createElement('input');
      newInput.type = 'text';
      newInput.className = 'player-input';
      newInput.placeholder = `Jugador ${inputs.length + 1}`;
      newInput.maxLength = 12;
      container.appendChild(newInput);
    },
  
    // Iniciar juego con jugadores
    startGame() {
      const inputs = document.querySelectorAll('.player-input');
      const players = [];
  
      inputs.forEach(input => {
        const name = input.value.trim();
        if (name) {
          players.push(name);
        }
      });
  
      if (players.length < 4) {
        alert('Necesitas al menos 4 jugadores!');
        return;
      }
  
      if (players.length > 8) {
        alert('Máximo 8 jugadores!');
        return;
      }
  
      // Inicializar jugadores y scores
      this.players = players;
      this.scores = {};
      players.forEach(player => {
        this.scores[player] = 0;
      });
  
      // Inicializar todas las preguntas disponibles
      this.availableQuestions = {};
      this.totalQuestions = 0;
      Object.keys(gameData).forEach(category => {
        this.availableQuestions[category] = [...gameData[category]];
        this.totalQuestions += gameData[category].length;
      });
      this.totalQuestionsAnswered = 0;
  
      // Empezar con el primer jugador
      this.currentPlayerIndex = 0;
      
      // Mostrar pantalla de categorías
      this.showCategorySelection();
    },
  
    // Mostrar selección de categoría
    showCategorySelection() {
      this.hideAllScreens();
      document.getElementById('category-screen').classList.add('active');
      
      // Actualizar el título con el jugador actual
      const categoryScreen = document.getElementById('category-screen');
      const h2 = categoryScreen.querySelector('h2');
      h2.textContent = `${this.players[this.currentPlayerIndex]}, ELEGÍ CATEGORÍA`;
      
      // Deshabilitar categorías sin preguntas
      const categoryButtons = document.querySelectorAll('.category-btn');
      categoryButtons.forEach(btn => {
        const category = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
        if (this.availableQuestions[category].length === 0) {
          btn.style.opacity = '0.3';
          btn.style.cursor = 'not-allowed';
          btn.onclick = null;
        } else {
          btn.style.opacity = '1';
          btn.style.cursor = 'pointer';
          btn.onclick = () => this.selectCategory(category);
        }
      });
    },
  
    // Seleccionar categoría y mostrar pregunta
    selectCategory(category) {
      // Verificar que la categoría tenga preguntas
      if (this.availableQuestions[category].length === 0) {
        alert('No quedan más preguntas en esta categoría!');
        return;
      }
  
      this.hideAllScreens();
      document.getElementById('game-screen').classList.add('active');
      
      // Tomar una pregunta random de la categoría
      const randomIndex = Math.floor(Math.random() * this.availableQuestions[category].length);
      const question = this.availableQuestions[category][randomIndex];
      
      // Guardar la pregunta actual y su índice
      this.currentQuestion = question;
      this.currentCategory = category;
      this.currentQuestionIndex = randomIndex;
      
      this.renderScoreboard();
      this.showQuestion();
    },
  
    // Mostrar pregunta actual
    showQuestion() {
      const currentPlayer = this.players[this.currentPlayerIndex];
  
      // Actualizar UI
      document.getElementById('current-player-name').textContent = currentPlayer;
      document.getElementById('question-num').textContent = this.totalQuestionsAnswered + 1;
      document.getElementById('question-text').textContent = this.currentQuestion.question;
  
      // Renderizar respuestas
      const answersContainer = document.getElementById('answers-container');
      answersContainer.innerHTML = '';
  
      const shuffledAnswers = this.shuffleArray([...this.currentQuestion.answers]);
      
      shuffledAnswers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.text;
        btn.onclick = () => this.checkAnswer(answer, btn);
        answersContainer.appendChild(btn);
      });
  
      // Esconder feedback
      document.getElementById('feedback').classList.remove('show');
      
      // Actualizar scoreboard con jugador activo
      this.renderScoreboard();
    },
  
    // Verificar respuesta
    checkAnswer(answer, btn) {
      const currentPlayer = this.players[this.currentPlayerIndex];
      const allButtons = document.querySelectorAll('.answer-btn');
      const feedback = document.getElementById('feedback');
  
      // Deshabilitar todos los botones
      allButtons.forEach(b => b.classList.add('disabled'));
  
      if (answer.correct) {
        // Respuesta correcta
        btn.classList.add('correct');
        this.scores[currentPlayer]++;
        feedback.textContent = '¡CORRECTO! +1 punto';
        feedback.className = 'feedback correct show';
      } else {
        // Respuesta incorrecta
        btn.classList.add('incorrect');
        feedback.textContent = '¡INCORRECTO! 😢';
        feedback.className = 'feedback incorrect show';
        
        // Mostrar respuesta correcta
        allButtons.forEach(b => {
          const answerText = b.textContent;
          const correctAnswer = this.currentQuestion.answers.find(a => a.correct);
          if (answerText === correctAnswer.text) {
            setTimeout(() => b.classList.add('correct'), 500);
          }
        });
      }
  
      // Eliminar la pregunta de las disponibles
      this.availableQuestions[this.currentCategory].splice(this.currentQuestionIndex, 1);
      this.totalQuestionsAnswered++;
  
      // Siguiente turno después de 2.5 segundos
      setTimeout(() => this.nextTurn(), 2500);
    },
  
    // Siguiente turno
    nextTurn() {
      // Pasar al siguiente jugador
      this.currentPlayerIndex++;
      
      // Si llegamos al final de los jugadores, volver al primero
      if (this.currentPlayerIndex >= this.players.length) {
        this.currentPlayerIndex = 0;
      }
  
      // Verificar si quedan preguntas
      const totalRemaining = Object.values(this.availableQuestions).reduce((sum, cat) => sum + cat.length, 0);
      
      if (totalRemaining === 0) {
        // No quedan más preguntas, mostrar resultados
        this.showResults();
        return;
      }
  
      // Mostrar selección de categoría para el siguiente jugador
      this.showCategorySelection();
    },
  
    // Renderizar scoreboard
    renderScoreboard() {
      const scoreboard = document.getElementById('scoreboard');
      scoreboard.innerHTML = '';
  
      this.players.forEach((player, index) => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        
        if (index === this.currentPlayerIndex) {
          scoreItem.classList.add('active');
        }
  
        scoreItem.innerHTML = `
          <div class="score-name">${player}</div>
          <div class="score-points">${this.scores[player]}</div>
        `;
        
        scoreboard.appendChild(scoreItem);
      });
    },
  
    // Mostrar resultados finales
    showResults() {
      this.hideAllScreens();
      document.getElementById('results-screen').classList.add('active');
  
      // Ordenar jugadores por puntaje
      const sortedPlayers = [...this.players].sort((a, b) => this.scores[b] - this.scores[a]);
  
      // Renderizar podio
      const podium = document.getElementById('podium');
      podium.innerHTML = '';
  
      const medals = ['🥇', '🥈', '🥉'];
  
      sortedPlayers.forEach((player, index) => {
        const podiumItem = document.createElement('div');
        podiumItem.className = 'podium-item';
        podiumItem.style.animationDelay = `${index * 0.2}s`;
  
        podiumItem.innerHTML = `
          <div class="podium-position">${medals[index] || '🏅'}</div>
          <div class="podium-name">${player}</div>
          <div class="podium-score">${this.scores[player]} pts</div>
        `;
  
        podium.appendChild(podiumItem);
      });
    },
  
    // Reiniciar juego
    restart() {
      this.players = [];
      this.currentPlayerIndex = 0;
      this.availableQuestions = {};
      this.totalQuestionsAnswered = 0;
      this.totalQuestions = 0;
      this.scores = {};
  
      // Limpiar inputs
      const container = document.getElementById('player-inputs');
      container.innerHTML = `
        <input type="text" class="player-input" placeholder="Jugador 1" maxlength="12">
        <input type="text" class="player-input" placeholder="Jugador 2" maxlength="12">
        <input type="text" class="player-input" placeholder="Jugador 3" maxlength="12">
        <input type="text" class="player-input" placeholder="Jugador 4" maxlength="12">
      `;
  
      this.hideAllScreens();
      document.getElementById('welcome-screen').classList.add('active');
    },
  
    // Ocultar todas las pantallas
    hideAllScreens() {
      document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
      });
    },
  
    // Mezclar array (Fisher-Yates shuffle)
    shuffleArray(array) {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    }
  };
  
  // INICIALIZACIÓN
  document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 Juego cargado correctamente!');
    console.log('Categorías disponibles:', Object.keys(gameData));
    console.log('Total de preguntas:', Object.values(gameData).reduce((sum, cat) => sum + cat.length, 0));
  });